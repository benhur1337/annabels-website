import { parse } from "next/dist/compiled/node-html-parser";

type Source = { slug: string; coverImage: string | null; content: string };

function uploadKey(source: string) {
  // Existing posts store the school's UploadThing URL. New ones store an admin preview path.
  return /^(?:https:\/\/4yll3lhgm8\.ufs\.sh\/f\/|\/admin\/post-image\/)([\w-]{1,256})$/.exec(source)?.[1];
}

export function blogMedia(post: Source, preview = false) {
  const keys = new Map<string, string>();
  function displayUrl(source: string, slot: string) {
    const key = uploadKey(source);
    if (key) {
      keys.set(slot, key);
      return preview ? `/admin/post-image/${key}` : `/media/posts/${encodeURIComponent(post.slug)}/${slot}`;
    }
    // Preserve site photographs inserted by an editor before the paths moved.
    const local = /^\/(?:images|media)\/(photos|playgroups)\/([a-z0-9-]+\.webp)$/.exec(source);
    if (local) return `/media/${local[1]}/${local[2]}`;
    if (source === "/images/hero.jpg") return "/media/photos/hero.webp";
    // Preserve unsupported legacy references when staff edit a post.
    return preview && source ? source : null;
  }

  const coverImage = displayUrl(post.coverImage ?? "", "cover");
  const document = parse(post.content);
  for (const [index, element] of document.querySelectorAll("img").entries()) {
    const src = displayUrl(element.rawAttributes.src ?? "", String(index));
    if (!preview) element.removeAttribute("srcset");
    if (src) element.setAttribute("src", src);
    else element.removeAttribute("src");
    if (src && !preview) {
      element.setAttribute("draggable", "false");
      const frame = parse('<span class="protected-photo"></span>').firstChild;
      element.replaceWith(frame);
      frame.appendChild(element);
      frame.insertAdjacentHTML("beforeend", '<canvas class="photo-overlay" width="1" height="1" aria-hidden="true"></canvas>');
    }
  }
  return { coverImage, content: document.toString(), keys };
}
