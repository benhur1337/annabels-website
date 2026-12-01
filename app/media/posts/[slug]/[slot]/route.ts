import { getPublishedPost } from "@/lib/blog";
import { blogMedia } from "@/lib/blog-media";
import { isPageMediaRequest, mediaError } from "@/lib/media-access";
import { servePostImage } from "@/lib/serve-post-image";

export async function GET(request: Request, context: RouteContext<"/media/posts/[slug]/[slot]">) {
  if (!isPageMediaRequest(request)) return mediaError(403);
  const { slug, slot } = await context.params;
  if (!/^(?:cover|\d{1,5})$/.test(slot)) return mediaError(404);
  const post = await getPublishedPost(slug);
  const key = post && blogMedia(post).keys.get(slot);
  return key ? servePostImage(key) : mediaError(404);
}
