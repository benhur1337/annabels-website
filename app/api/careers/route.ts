import { readMultipart } from "@/lib/multipart";
import { createHash } from "node:crypto";
import { Resend } from "resend";
import { MAX_RESUME_BYTES, resumeExtension } from "@/lib/careers";
import {
  buildCareerConfirmationEmail,
  buildInternalNotificationHtml,
  type DetailRow,
} from "@/app/api/inquiries/emails";

export const runtime = "nodejs";

const MAX_REQUEST_BYTES = MAX_RESUME_BYTES + 64 * 1024;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function text(form: FormData, key: string, max: number) {
  const value = form.get(key);
  return typeof value === "string" ? value.trim().replace(/\r\n/g, "\n").slice(0, max) : "";
}

function failure(code: string, status = 400) {
  return Response.json({ error: code }, { status });
}

export async function POST(request: Request) {
  const form = await readMultipart(request, MAX_REQUEST_BYTES);
  if (form instanceof Response) return form;

  if (text(form, "website", 100)) return Response.json({ ok: true, confirmationSent: true });

  const name = text(form, "name", 120).replace(/[\r\n]+/g, " ");
  const email = text(form, "email", 254);
  const telephone = text(form, "telephone", 50);
  const position = text(form, "position", 120).replace(/[\r\n]+/g, " ");
  const message = text(form, "message", 5000);
  const resume = form.get("resume");

  if (!name || !emailPattern.test(email) || !position || form.get("consent") !== "yes") {
    return failure("required");
  }
  if (!(resume instanceof File) || resume.size === 0) return failure("fileRequired");
  if (resume.size > MAX_RESUME_BYTES) return failure("fileSize", 413);

  const extension = resumeExtension(resume.name);
  const content = Buffer.from(await resume.arrayBuffer());
  const validSignature =
    (extension === "pdf" && content.subarray(0, 5).toString() === "%PDF-") ||
    (extension === "doc" && content.subarray(0, 8).equals(Buffer.from("d0cf11e0a1b11ae1", "hex"))) ||
    (extension === "docx" && content.subarray(0, 4).equals(Buffer.from("504b0304", "hex")) &&
      content.includes(Buffer.from("word/document.xml")) && content.includes(Buffer.from("[Content_Types].xml")));
  if (!validSignature) return failure("fileType");

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.EMAIL_FROM?.trim();
  const recipients = [...new Set([process.env.INTERNAL_CONTACT_EMAIL, process.env.SECONDARY_CONTACT_EMAIL]
    .map(value => value?.trim()).filter((value): value is string => Boolean(value)))];
  if (!apiKey || !from || !recipients.length) {
    console.error("Career email configuration is incomplete.");
    return failure("unavailable", 503);
  }

  const filename = resume.name.replace(/[^\p{L}\p{N}._ -]/gu, "_").slice(-160);
  const details: DetailRow[] = [
    ["Name", name], ["Email", email], ["Telephone", telephone],
    ["Position of interest", position], ["Message", message], ["Résumé attached", filename],
  ].filter((row): row is DetailRow => Boolean(row[1]));
  // Stable keys make a retry safe if the connection drops after an email is sent.
  const fingerprint = createHash("sha256").update(JSON.stringify(details)).update(content).digest("hex");
  const resend = new Resend(apiKey);
  try {
    const result = await resend.emails.send({
      from, to: recipients, replyTo: email,
      subject: `Job application: ${position} — ${name}`,
      text: `${details.map(([label, value]) => `${label}:\n${value}`).join("\n\n")}\n\nThe applicant consented to use of their information for recruitment.`,
      html: buildInternalNotificationHtml("New job application", name, details),
      attachments: [{ filename, content }],
    }, { idempotencyKey: `career-team/${fingerprint}` });
    if (result.error) {
      console.error("Resend rejected a career application:", result.error.name);
      return failure("send", 502);
    }
  } catch {
    console.error("Could not deliver a career application.");
    return failure("send", 502);
  }

  // Once the team has the application, an acknowledgement failure must not
  // encourage the applicant to submit the same résumé again.
  let confirmationSent = false;
  try {
    const confirmation = buildCareerConfirmationEmail(name.split(/\s+/)[0], position);
    const result = await resend.emails.send({
      from, to: email, replyTo: recipients[0], ...confirmation,
    }, { idempotencyKey: `career-applicant/${fingerprint}` });
    confirmationSent = !result.error;
    if (result.error) console.error("Resend rejected a career acknowledgement:", result.error.name);
  } catch {
    console.error("Could not deliver a career acknowledgement.");
  }
  return Response.json({ ok: true, confirmationSent });
}
