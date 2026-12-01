import { readFile } from "node:fs/promises";
import path from "node:path";
import { UTApi, UTFile } from "uploadthing/server";

const assets = ["public/images/logo.png"] as const;

const contentTypes: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
};

async function main() {
  if (!process.env.UPLOADTHING_TOKEN) {
    throw new Error("UPLOADTHING_TOKEN is required.");
  }

  const files = await Promise.all(
    assets.map(async (assetPath) => {
      const absolutePath = path.join(process.cwd(), assetPath);
      const extension = path.extname(assetPath).toLowerCase();
      const content = await readFile(absolutePath);

      return new UTFile([content], path.basename(assetPath), {
        customId: `annabels-${path.basename(assetPath, extension)}`,
        type: contentTypes[extension],
      });
    }),
  );

  const uploads = await new UTApi().uploadFiles(files, {
    acl: "public-read",
    concurrency: 4,
  });

  const manifest = Object.fromEntries(
    uploads.map((result, index) => {
      if (result.error) {
        throw new Error(
          `Failed to upload ${assets[index]}: ${result.error.message}`,
        );
      }

      return [assets[index], result.data.ufsUrl];
    }),
  );

  console.log(JSON.stringify(manifest, null, 2));
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
