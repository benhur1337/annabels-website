import { currentAdmin } from "@/lib/auth";
import { sql } from "@/lib/db";
import { bibSvg } from "@/lib/fun-run-bibs";
import { openRoster } from "@/lib/fun-run-storage";
import { zip } from "@/lib/zip";

export async function GET() {
  if (!await currentAdmin()) return new Response(null, { status: 401 });
  // Oldest first, so a runner keeps their number as new registrations arrive.
  const submissions = await sql`SELECT roster FROM fun_run_registrations ORDER BY created_at, id`;
  const files: { name: string; data: Buffer }[] = [];
  for (const row of submissions) {
    for (const runner of openRoster(row.roster)) {
      const number = String(files.length + 1).padStart(3, "0");
      const slug = runner.name.normalize("NFC").replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "").slice(0, 40);
      files.push({ name: `bib-${number}${runner.distance ? "-" + runner.distance : ""}${slug && "-" + slug}.svg`, data: Buffer.from(bibSvg(number, runner)) });
    }
  }
  return new Response(new Uint8Array(zip(files)), { headers: {
    "Content-Type": "application/zip",
    "Content-Disposition": 'attachment; filename="fun-run-2027-bibs.zip"',
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
  } });
}
