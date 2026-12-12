import { createUploadthing, type FileRouter } from "uploadthing/next";
import { UploadThingError } from "uploadthing/server";

import { getAdminSession } from "@/lib/auth";

const f = createUploadthing();

export const ourFileRouter = {
  imageUploader: f(
    {
      "image/webp": {
        maxFileSize: "4MB",
        maxFileCount: 1,
      },
    },
    { awaitServerData: false },
  )
    .middleware(async () => {
      const session = await getAdminSession();

      if (!session) {
        throw new UploadThingError("Unauthorized");
      }

      return { userId: session.id };
    })
    .onUploadComplete(async ({ file }) => {
      return {
        url: file.ufsUrl,
        key: file.key,
        name: file.name,
        size: file.size,
      };
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
