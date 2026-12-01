import Link from "next/link";
import { PostForm } from "@/components/admin/PostForm";
import { migrate } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function NewPostPage() {
  await migrate();

  return (
    <>
      <div className="admin-page-head">
        <div>
          <Link className="admin-back" href="/admin">
            ← Posts
          </Link>
          <h1>New post</h1>
        </div>
      </div>
      <PostForm />
    </>
  );
}
