import { currentAdmin } from "@/lib/auth";
import { sql } from "@/lib/db";
import { unseal } from "@/lib/fun-run-storage";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!await currentAdmin()) return new Response(null, { status: 401 });
  const { id } = await params;
  if (!/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id)) return new Response(null, { status: 404 });

  const [row] = await sql`SELECT receipt, receipt_type FROM fun_run_registrations WHERE id = ${id}`;
  if (!row?.receipt) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(unseal(row.receipt)), { headers: {
    "Content-Type": "application/octet-stream",
    "Content-Disposition": `attachment; filename="receipt-${id}.${row.receipt_type}"`,
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
  } });
}
