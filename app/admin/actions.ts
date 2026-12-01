"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  createPost,
  deletePost,
  slugTaken,
  slugify,
  updatePost,
  type PostInput,
} from "@/lib/blog";
import {
  credentialsValid,
  currentAdmin,
  endSession,
  startSession,
} from "@/lib/auth";

export type FormState = { error?: string };

export async function signIn(
  _state: FormState,
  formData: FormData,
): Promise<FormState> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const from = String(formData.get("from") ?? "");

  if (!credentialsValid(email, password)) {
    return { error: "Those details don't match. Please try again." };
  }

  await startSession(email);
  redirect(from.startsWith("/admin") ? from : "/admin");
}

export async function signOut() {
  await endSession();
  redirect("/admin/login");
}

async function requireAdmin() {
  if (!(await currentAdmin())) redirect("/admin/login");
}

function readPostForm(formData: FormData): PostInput {
  const title = String(formData.get("title") ?? "").trim();
  const rawSlug = String(formData.get("slug") ?? "").trim();

  return {
    title,
    slug: slugify(rawSlug || title),
    excerpt: String(formData.get("excerpt") ?? "").trim(),
    category: String(formData.get("category") ?? "").trim(),
    content: String(formData.get("content") ?? ""),
    coverImage: String(formData.get("coverImage") ?? "").trim() || null,
    coverAlt: String(formData.get("coverAlt") ?? "").trim(),
    published: formData.get("published") === "on",
  };
}

function validate(input: PostInput): string | null {
  if (!input.title) return "A title is required.";
  if (!input.slug) return "That title doesn't produce a usable web address.";
  if (input.published && !input.excerpt) {
    return "An excerpt is required before a post can be published.";
  }

  return null;
}

export async function savePost(
  _state: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  const input = readPostForm(formData);

  if (input.published && (input.coverImage || /<img\b/i.test(input.content)) &&
      formData.get("photoReview") !== "on") {
    return { error: "Check the public website photo permissions before publishing." };
  }

  const problem = validate(input);
  if (problem) return { error: problem };

  if (await slugTaken(input.slug, id || undefined)) {
    return { error: `The web address "${input.slug}" is already in use.` };
  }

  const post = id ? await updatePost(id, input) : await createPost(input);
  if (!post) return { error: "That post no longer exists." };

  revalidatePath("/blog");
  revalidatePath(`/blog/${post.slug}`);
  revalidatePath("/admin");
  redirect(`/admin/posts/${post.id}?saved=1`);
}

export async function removePost(formData: FormData) {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  if (id) await deletePost(id);

  revalidatePath("/blog");
  revalidatePath("/admin");
  redirect("/admin");
}
