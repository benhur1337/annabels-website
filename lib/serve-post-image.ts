import "server-only";
import sharp from "sharp";
import { UTApi } from "uploadthing/server";
import { mediaError, mediaHeaders } from "./media-access";

export async function servePostImage(key: string) {
  try {
    const { ufsUrl } = await new UTApi().generateSignedURL(key, { expiresIn: "1 minute" });
    const source = await fetch(ufsUrl, {
      cache: "no-store", redirect: "error", signal: AbortSignal.timeout(10000),
    });
    if (!source.ok) return mediaError(source.status === 404 ? 404 : 502);

    // Re-encoding strips embedded metadata while retaining animated frames.
    const image = sharp(await source.arrayBuffer(), { animated: true, limitInputPixels: 50_000_000 });
    const data = await image.rotate().resize({
      width: 1600, height: 1600, fit: "inside", withoutEnlargement: true,
    }).webp({ quality: 80 }).toBuffer();
    return new Response(new Uint8Array(data), {
      headers: { ...mediaHeaders, "Content-Type": "image/webp" },
    });
  } catch {
    return mediaError(502);
  }
}
