import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import { migrate } from "@/lib/db";

export const dynamic = "force-dynamic";

function formatDate(value: string | null) {
  if (!value) return "—";

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

export default async function AdminDashboard() {
  await migrate();
  const posts = await getAllPosts();
  const drafts = posts.filter((post) => !post.published).length;

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>Posts</h1>
          <p className="admin-empty-note">
            {posts.length} total
            {drafts > 0 && ` · ${drafts} draft${drafts === 1 ? "" : "s"}`}
          </p>
        </div>
        <Link className="admin-btn" href="/admin/posts/new">
          New post
        </Link>
      </div>

      {posts.length === 0 ? (
        <div className="admin-panel admin-blank">
          <p>No posts yet.</p>
          <Link className="admin-btn" href="/admin/posts/new">
            Write the first one
          </Link>
        </div>
      ) : (
        <ul className="admin-list">
          {posts.map((post) => (
            <li key={post.id}>
              <Link href={`/admin/posts/${post.id}`}>
                <span className="admin-list-title">{post.title}</span>
                <span className="admin-list-meta">
                  <span
                    className={
                      post.published ? "admin-tag is-live" : "admin-tag"
                    }
                  >
                    {post.published ? "Published" : "Draft"}
                  </span>
                  {post.category && <span>{post.category}</span>}
                  <span>{formatDate(post.publishedAt)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
