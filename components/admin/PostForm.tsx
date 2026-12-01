"use client";

import Link from "next/link";
import { useActionState, useRef, useState } from "react";
import { Editor } from "@/components/admin/Editor";
import { savePost, type FormState } from "@/app/admin/actions";
import { useUploadThing } from "@/lib/uploadthing";
import {
  isSupportedPostImage,
  postImageAccept,
  postImageFormatError,
} from "@/lib/post-images";
import type { BlogPost } from "@/lib/blog";

function slugPreview(title: string, slug: string) {
  const source = slug || title;

  return (
    source
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80) || "…"
  );
}

export function PostForm({ post }: { post?: BlogPost }) {
  const [state, formAction, pending] = useActionState<FormState, FormData>(
    savePost,
    {},
  );

  const [title, setTitle] = useState(post?.title ?? "");
  const [slug, setSlug] = useState(post?.slug ?? "");
  const [content, setContent] = useState(post?.content ?? "");
  const [coverImage, setCoverImage] = useState(post?.coverImage ?? "");
  const [published, setPublished] = useState(post?.published ?? false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const coverInput = useRef<HTMLInputElement>(null);

  const { startUpload, isUploading } = useUploadThing("postImage", {
    onClientUploadComplete: (files) => {
      const url = files?.[0]?.serverData.url;
      if (url) setCoverImage(url);
    },
    onUploadError: (error) => setUploadError(error.message),
  });

  return (
    <form action={formAction} className="admin-form">
      {post && <input type="hidden" name="id" value={post.id} />}
      <input type="hidden" name="content" value={content} />
      <input type="hidden" name="coverImage" value={coverImage} />

      <div className="admin-form-main">
        <label className="admin-field">
          <span>Title</span>
          <input
            name="title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Why we let them get muddy"
            required
          />
        </label>

        <label className="admin-field">
          <span>Excerpt</span>
          <textarea
            name="excerpt"
            defaultValue={post?.excerpt ?? ""}
            rows={3}
            placeholder="Two or three sentences shown on the blog listing card."
          />
        </label>

        <div className="admin-field">
          <span>Body</span>
          <Editor value={content} onChange={setContent} />
        </div>
      </div>

      <aside className="admin-form-aside">
        <div className="admin-panel">
          <label className="admin-field">
            <span>Web address</span>
            <input
              name="slug"
              value={slug}
              onChange={(event) => setSlug(event.target.value)}
              placeholder="auto from title"
            />
            <small>/blog/{slugPreview(title, slug)}</small>
          </label>

          <label className="admin-field">
            <span>Category</span>
            <input
              name="category"
              defaultValue={post?.category ?? ""}
              placeholder="In the garden"
            />
          </label>
        </div>

        <div className="admin-panel">
          <span className="admin-panel-title">Cover image</span>
          {coverImage ? (
            // The admin preview requires the editor’s session cookie.
            // eslint-disable-next-line @next/next/no-img-element
            <img className="admin-cover" src={coverImage} alt="" />
          ) : (
            <p className="admin-empty-note">No cover image yet.</p>
          )}

          <div className="admin-panel-actions">
            <button
              type="button"
              className="admin-btn-quiet"
              disabled={isUploading}
              onClick={() => coverInput.current?.click()}
            >
              {isUploading ? "Uploading…" : coverImage ? "Replace" : "Upload"}
            </button>
            {coverImage && (
              <button
                type="button"
                className="admin-btn-quiet"
                onClick={() => setCoverImage("")}
              >
                Remove
              </button>
            )}
          </div>

          <input
            ref={coverInput}
            type="file"
            accept={postImageAccept}
            hidden
            onChange={(event) => {
              const file = event.target.files?.[0];
              event.target.value = "";
              if (!file) return;
              setUploadError(null);
              if (!isSupportedPostImage(file)) {
                setUploadError(postImageFormatError);
                return;
              }
              void startUpload([file]);
            }}
          />
          <p className="admin-empty-note">
            JPG, PNG, WebP, GIF or AVIF, up to 8 MB. Export HEIC photos as JPG first.
          </p>
          {uploadError && (
            <p className="admin-error" role="alert">{uploadError}</p>
          )}

          <label className="admin-field">
            <span>Image description</span>
            <input
              name="coverAlt"
              defaultValue={post?.coverAlt ?? ""}
              placeholder="Describe the photo for screen readers"
            />
          </label>
        </div>

        <div className="admin-panel">
          <label className="admin-check">
            <input
              type="checkbox"
              name="published"
              checked={published}
              onChange={(event) => setPublished(event.target.checked)}
            />
            <span>Published</span>
          </label>
          {published && (coverImage || /<img\b/i.test(content)) && (
            <label className="admin-check">
              <input type="checkbox" name="photoReview" required />
              <span>I checked every photo against the school’s records for public website use.</span>
            </label>
          )}
        </div>

        {state.error && <p className="admin-error">{state.error}</p>}

        <div className="admin-panel-actions">
          <button className="admin-btn" type="submit" disabled={pending}>
            {pending ? "Saving…" : "Save post"}
          </button>
          <Link className="admin-btn-quiet" href="/admin">
            Cancel
          </Link>
        </div>
      </aside>
    </form>
  );
}
