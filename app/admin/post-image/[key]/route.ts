import { currentAdmin } from "@/lib/auth";
import { mediaError } from "@/lib/media-access";
import { servePostImage } from "@/lib/serve-post-image";

export async function GET(_request: Request, context: RouteContext<"/admin/post-image/[key]">) {
  if (!(await currentAdmin())) return mediaError(401);
  const { key } = await context.params;
  return /^[\w-]{1,256}$/.test(key) ? servePostImage(key) : mediaError(404);
}
