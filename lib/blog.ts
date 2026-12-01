import "server-only";
import { sql } from "@/lib/db";

/** A post as the public blog pages consume it. */
export type BlogPost = {
  id: string;
  /** URL segment — the post lives at /blog/[slug]. */
  slug: string;
  title: string;
  /** Two or three sentences shown on the listing card. */
  excerpt: string;
  /** Short label shown above the title, e.g. "In the garden". */
  category: string;
  /** Tiptap output, stored as HTML. */
  content: string;
  coverImage: string | null;
  coverAlt: string;
  readingMinutes: number;
  published: boolean;
  /** ISO timestamp; formatted per locale at render time. */
  publishedAt: string | null;
  updatedAt: string;
};

type PostRow = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  content: string;
  cover_image: string | null;
  cover_alt: string;
  reading_minutes: number;
  published: boolean;
  published_at: Date | null;
  updated_at: Date;
};

function toPost(row: PostRow): BlogPost {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    category: row.category,
    content: row.content,
    coverImage: row.cover_image,
    coverAlt: row.cover_alt,
    readingMinutes: row.reading_minutes,
    published: row.published,
    publishedAt: row.published_at?.toISOString() ?? null,
    updatedAt: row.updated_at.toISOString(),
  };
}

/** Rough estimate at ~200 words per minute, floored at 1. */
export function readingMinutesFor(html: string) {
  const words = html
    .replace(/<[^>]*>/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;

  return Math.max(1, Math.round(words / 200));
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

/** Postgres "undefined_table" — the migration hasn't run against this database yet. */
function isMissingTable(error: unknown) {
  return (error as { code?: string })?.code === "42P01";
}

/** Published posts, newest first — what the public /blog page shows. */
export async function getPublishedPosts(): Promise<BlogPost[]> {
  try {
    const rows = await sql<PostRow[]>`
      SELECT * FROM posts
      WHERE published = true
      ORDER BY published_at DESC NULLS LAST, created_at DESC
    `;

    return rows.map(toPost);
  } catch (error) {
    // A brand-new database should show the empty state, not a 500.
    if (isMissingTable(error)) return [];
    throw error;
  }
}

export async function getPublishedPost(slug: string): Promise<BlogPost | null> {
  try {
    const [row] = await sql<PostRow[]>`
      SELECT * FROM posts WHERE slug = ${slug} AND published = true LIMIT 1
    `;

    return row ? toPost(row) : null;
  } catch (error) {
    if (isMissingTable(error)) return null;
    throw error;
  }
}

/** Every post including drafts — admin only. */
export async function getAllPosts(): Promise<BlogPost[]> {
  const rows = await sql<PostRow[]>`
    SELECT * FROM posts ORDER BY updated_at DESC
  `;

  return rows.map(toPost);
}

export async function getPost(id: string): Promise<BlogPost | null> {
  const [row] = await sql<PostRow[]>`SELECT * FROM posts WHERE id = ${id} LIMIT 1`;

  return row ? toPost(row) : null;
}

export type PostInput = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  content: string;
  coverImage: string | null;
  coverAlt: string;
  published: boolean;
};

export async function createPost(input: PostInput): Promise<BlogPost> {
  const [row] = await sql<PostRow[]>`
    INSERT INTO posts ${sql({
      slug: input.slug,
      title: input.title,
      excerpt: input.excerpt,
      category: input.category,
      content: input.content,
      cover_image: input.coverImage,
      cover_alt: input.coverAlt,
      reading_minutes: readingMinutesFor(input.content),
      published: input.published,
      published_at: input.published ? new Date() : null,
    })}
    RETURNING *
  `;

  return toPost(row);
}

export async function updatePost(
  id: string,
  input: PostInput,
): Promise<BlogPost | null> {
  const [row] = await sql<PostRow[]>`
    UPDATE posts SET ${sql({
      slug: input.slug,
      title: input.title,
      excerpt: input.excerpt,
      category: input.category,
      content: input.content,
      cover_image: input.coverImage,
      cover_alt: input.coverAlt,
      reading_minutes: readingMinutesFor(input.content),
      published: input.published,
      updated_at: new Date(),
    })},
    -- stamp published_at the first time a post goes live, then leave it alone
    published_at = CASE
      WHEN ${input.published} AND published_at IS NULL THEN now()
      WHEN ${input.published} THEN published_at
      ELSE NULL
    END
    WHERE id = ${id}
    RETURNING *
  `;

  return row ? toPost(row) : null;
}

export async function deletePost(id: string) {
  await sql`DELETE FROM posts WHERE id = ${id}`;
}

/** True when another post already owns this slug. */
export async function slugTaken(slug: string, exceptId?: string) {
  const rows = exceptId
    ? await sql`SELECT 1 FROM posts WHERE slug = ${slug} AND id <> ${exceptId} LIMIT 1`
    : await sql`SELECT 1 FROM posts WHERE slug = ${slug} LIMIT 1`;

  return rows.length > 0;
}
