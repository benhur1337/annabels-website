export const postImageAccept = "image/jpeg,image/png,image/webp,image/gif,image/avif";

export const postImageFormatError =
  "Choose a JPG, PNG, WebP, GIF or AVIF image. Export HEIC photos as JPG before uploading.";

export function isSupportedPostImage(file: { name: string; type: string }) {
  // Check the extension too: phones sometimes report HEIC as a generic image.
  return (
    !/\.(heic|heif|hif)$/i.test(file.name) &&
    postImageAccept.split(",").includes(file.type.toLowerCase())
  );
}
