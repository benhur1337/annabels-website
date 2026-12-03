import { redirect } from "next/navigation";
import { currentAdmin } from "@/lib/auth";
import { sql } from "@/lib/db";

export default async function FunRunSubmissions() {
  if (!await currentAdmin()) redirect("/admin/login");
  const rows = await sql`
    SELECT id, created_at, email, runner_count, confirmation_sent, receipt_type
    FROM fun_run_registrations ORDER BY created_at DESC, id
  `;
  const totalRunners = rows.reduce((sum, row) => sum + row.runner_count, 0);
  const date = new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Bangkok",
  });

  return (
    <>
      <div className="admin-page-head run-admin-head">
        <div>
          <h1>Fun Run submissions</h1>
          <p className="admin-empty-note">January 2027 · {rows.length} registrations · {totalRunners} runners</p>
        </div>
        <div className="admin-panel-actions">
          <a className="admin-btn-quiet" href="/admin/fun-run/bibs">Generate Bibs</a>
          <a className="admin-btn-quiet" href="/admin/fun-run/export">Download CSV</a>
          <a className="admin-btn" href="/admin/fun-run/export?format=excel">Download for Excel</a>
        </div>
      </div>
      {rows.length === 0 ? <p className="admin-panel">No registrations yet.</p> : (
        <div className="admin-panel run-table-wrap">
          <table className="run-table">
            <caption className="admin-empty-note">Submission times are shown in Bangkok time.</caption>
            <thead><tr><th>Received</th><th>Contact / reference</th><th>Runners</th><th>Auto-reply</th><th>Receipt</th></tr></thead>
            <tbody>{rows.map(row => (
              <tr key={row.id}>
                <td>{date.format(row.created_at)}</td>
                <td>{row.email}<small>{row.id}</small></td>
                <td>{row.runner_count}</td>
                <td>{row.confirmation_sent ? "Sent" : "Unsent"}</td>
                <td>{row.receipt_type ? <a href={`/admin/fun-run/${row.id}/receipt`}>Download receipt</a> : "No payment required"}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
    </>
  );
}
