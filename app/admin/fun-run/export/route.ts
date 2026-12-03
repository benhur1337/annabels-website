import { currentAdmin } from "@/lib/auth";
import { sql } from "@/lib/db";
import { openRoster } from "@/lib/fun-run-storage";
import { registrationsCsv, registrationsExcel, tshirtLabel } from "@/lib/fun-run-export";
import messages from "@/messages/en.json";

export async function GET(request: Request) {
  if (!await currentAdmin()) return new Response(null, { status: 401 });
  const submissions = await sql`
    SELECT id, created_at, email, roster, runner_count, confirmation_sent, receipt_type
    FROM fun_run_registrations ORDER BY created_at DESC, id
  `;
  const rows = [["Registration reference", "Submitted (UTC)", "Contact email", "Group size", "Runner name", "Age group", "Distance", "T-shirt size", "Entry", "Entry fee (THB)", "Auto-reply", "Receipt (admin sign-in required)"]];
  for (const row of submissions) {
    for (const runner of openRoster(row.roster)) {
      rows.push([row.id, row.created_at.toISOString(), row.email, String(row.runner_count), runner.name,
        runner.ageGroup ? messages.FunRun.ageGroups[runner.ageGroup] : "",
        runner.distance ? messages.FunRun.distances[runner.distance] : "",
        runner.tshirtSize ? tshirtLabel(runner.tshirtSize) : "",
        runner.category === "adult" ? "Adult" : "Child", String(runner.fee),
        row.confirmation_sent ? "Sent" : "Unsent", row.receipt_type ? new URL(`/admin/fun-run/${row.id}/receipt`, request.url).href : ""]);
    }
  }
  const excel = new URL(request.url).searchParams.get("format") === "excel";
  return new Response(excel ? registrationsExcel(rows) : registrationsCsv(rows), { headers: {
    "Content-Type": excel ? "application/xml; charset=utf-8" : "text/csv; charset=utf-8",
    "Content-Disposition": `attachment; filename="fun-run-2027.${excel ? "xml" : "csv"}"`,
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
  } });
}
