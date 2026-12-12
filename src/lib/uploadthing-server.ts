import "server-only";

import { UTApi } from "uploadthing/server";

export const utapi = new UTApi();

export async function deleteUploadedFile(key: string | null | undefined) {
  if (!key) return;

  try {
    await utapi.deleteFiles(key);
  } catch {
    // The database row is the source of truth. A stale file must not block
    // deleting or replacing content.
  }
}
