import { createHash } from "node:crypto";
import { Resend } from "resend";
import { buildFunRunConfirmationEmail } from "@/app/api/inquiries/emails";
import { sql } from "@/lib/db";
import { MAX_RECEIPT_BYTES, readRunners, runnerFee } from "@/lib/fun-run";
import { receiptType, seal } from "@/lib/fun-run-storage";
import { readMultipart } from "@/lib/multipart";

export async function POST(request: Request) {
  const form = await readMultipart(request, MAX_RECEIPT_BYTES + 64 * 1024);
  if (form instanceof Response) return form;
  if (form.get("website")) return Response.json({ error: "invalid" }, { status: 400 });

  const email = form.get("email")?.toString().trim();
  const runners = readRunners(form);
  if (!email || email.length > 254 || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email) ||
      !runners || form.get("consent") !== "yes") {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  const receipt = form.get("receipt");
  const roster = runners.map(runner => ({ ...runner, fee: runnerFee(runner.ageGroup) }));
  const fee = roster.reduce((total, runner) => total + runner.fee, 0);
  let bytes: Buffer | null = null;
  let type: ReturnType<typeof receiptType> = null;
  if (fee > 0) {
    if (!(receipt instanceof File) || !receipt.size || receipt.size > MAX_RECEIPT_BYTES) {
      return Response.json({ error: "receipt" }, { status: 400 });
    }
    bytes = Buffer.from(await receipt.arrayBuffer());
    type = receiptType(bytes);
    if (!type) return Response.json({ error: "receipt" }, { status: 400 });
  }

  const fingerprint = createHash("sha256").update(JSON.stringify([email, runners])).update(bytes ?? "").digest("hex");
  let registration;
  try {
    const [inserted] = await sql`
      INSERT INTO fun_run_registrations (fingerprint, email, runner_count, roster, receipt, receipt_type)
      VALUES (${fingerprint}, ${email}, ${runners.length}, ${seal(Buffer.from(JSON.stringify(roster)))}, ${bytes && seal(bytes)}, ${type})
      ON CONFLICT (fingerprint) DO NOTHING RETURNING id, confirmation_sent
    `;
    registration = inserted ?? (await sql`
      SELECT id, confirmation_sent FROM fun_run_registrations WHERE fingerprint = ${fingerprint}
    `)[0];
  } catch {
    console.error("Could not save a Fun Run registration. Check the database migration and encryption key.");
    return Response.json({ error: "unavailable" }, { status: 503 });
  }

  const id: string = registration.id;
  let confirmationSent: boolean = registration.confirmation_sent;
  if (!confirmationSent) {
    try {
      const from = process.env.EMAIL_FROM;
      if (!from) throw new Error("Missing sender");
      const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
        from, to: email, replyTo: process.env.INTERNAL_CONTACT_EMAIL || "annabels@annabels.ac.th",
        ...buildFunRunConfirmationEmail(id, runners.length, fee),
      }, { idempotencyKey: `fun-run/${id}` });
      if (error) throw new Error("Email rejected");
      confirmationSent = true;
      await sql`UPDATE fun_run_registrations SET confirmation_sent = true WHERE id = ${id}`;
    } catch {
      console.error("Could not complete Fun Run email acknowledgement.");
    }
  }
  return Response.json({ ok: true, reference: id, confirmationSent });
}
