import type { Metadata } from "next";
import Link from "next/link";
import { currentAdmin } from "@/lib/auth";
import { signOut } from "@/app/admin/actions";

export const metadata: Metadata = {
  title: "Admin | Annabel's Early Years",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const admin = await currentAdmin();

  return (
    <div className="admin">
      {admin && (
        <header className="admin-header">
          <Link className="admin-brand" href="/admin">
            Annabel&rsquo;s <span>Admin</span>
          </Link>
          <div className="admin-header-end">
            <Link href="/admin/fun-run">Fun Run submissions</Link>
            <Link href="/blog" target="_blank" rel="noreferrer">
              View blog
            </Link>
            <form action={signOut}>
              <button className="admin-btn-quiet" type="submit">
                Sign out
              </button>
            </form>
          </div>
        </header>
      )}
      <main className="admin-main">{children}</main>
    </div>
  );
}
