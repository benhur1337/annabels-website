import Link from "next/link";
import { notFound } from "next/navigation";
import { PostForm } from "@/components/admin/PostForm";
import { removePost } from "@/app/admin/actions";
import { blogMedia } from "@/lib/blog-media";
import { getPost } from "@/lib/blog";

export const dynamic = "force-dynamic";

export default async function EditPostPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const { id } = await params;
  const { saved } = await searchParams;
  const post = await getPost(id);

  if (!post) notFound();
  const { coverImage, content } = blogMedia(post, true);

  return (
    <>
      <div className="admin-page-head">
        <div>
          <Link className="admin-back" href="/admin">
            ← Posts
          </Link>
          <h1>Edit post</h1>
          {saved && <p className="admin-saved">Saved.</p>}
        </div>
        <div className="admin-page-head-actions">
          {post.published && (
            <Link
              className="admin-btn-quiet"
              href={`/blog/${post.slug}`}
              target="_blank"
              rel="noreferrer"
            >
              View
            </Link>
          )}
          <form action={removePost}>
            <input type="hidden" name="id" value={post.id} />
            <button className="admin-btn-danger" type="submit">
              Delete
            </button>
          </form>
        </div>
      </div>
      <PostForm post={{ ...post, coverImage, content }} />
    </>
  );
}
