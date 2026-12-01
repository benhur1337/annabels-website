import { readFile } from "node:fs/promises";
import path from "node:path";
import { isPageMediaRequest, mediaError, mediaHeaders } from "@/lib/media-access";

export async function GET(request: Request, context: RouteContext<"/media/[collection]/[file]">) {
  if (!isPageMediaRequest(request)) return mediaError(403);
  const { collection, file } = await context.params;
  if (!["photos", "playgroups", "prospectus"].includes(collection) ||
      !/^[a-z0-9-]+\.webp$/.test(file)) return mediaError(404);

  try {
    const data = await readFile(path.join(process.cwd(), "media", collection, file));
    return new Response(new Uint8Array(data), {
      headers: { ...mediaHeaders, "Content-Type": "image/webp" },
    });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return mediaError(404);
    throw error;
  }
}
