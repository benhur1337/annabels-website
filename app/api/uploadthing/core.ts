import { createUploadthing, type FileRouter } from "uploadthing/next";
import { UploadThingError } from "uploadthing/server";
import { currentAdmin } from "@/lib/auth";
import { isSupportedPostImage, postImageFormatError } from "@/lib/post-images";

const f = createUploadthing();

export const uploadRouter = {
  // Images placed inside a post body, and post cover images.
  postImage: f({
    image: { maxFileSize: "8MB", maxFileCount: 1, acl: "private" },
  })
    .middleware(async ({ files }) => {
      const admin = await currentAdmin();

      if (!admin) throw new UploadThingError("Not signed in.");

      if (files.some((file) => !isSupportedPostImage(file))) {
        throw new UploadThingError(postImageFormatError);
      }

      return { admin };
    })
    .onUploadComplete(({ file }) => {
      return { url: `/admin/post-image/${file.key}` };
    }),
} satisfies FileRouter;

export type UploadRouter = typeof uploadRouter;
