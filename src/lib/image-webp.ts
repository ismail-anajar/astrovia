const MAX_BYTES = 4 * 1024 * 1024;
const QUALITIES = [0.82, 0.75, 0.65, 0.55];

function canvasToWebp(
  canvas: HTMLCanvasElement,
  quality: number,
): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob(resolve, "image/webp", quality);
  });
}

/**
 * Re-encodes an image as WebP without changing its width or height.
 * Quality is lowered only when the file would otherwise exceed UploadThing's
 * 4 MB limit. Images are never resized or cropped.
 */
export async function convertImageToWebP(file: File): Promise<File> {
  if (file.type === "image/svg+xml" || file.type === "image/gif") {
    throw new Error("Use a JPG, PNG, or WebP image. SVG and GIF are not supported.");
  }

  if (!file.type.startsWith("image/")) {
    throw new Error("Please choose an image file.");
  }

  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;

  const context = canvas.getContext("2d");
  if (!context) {
    bitmap.close();
    throw new Error("This browser cannot convert images.");
  }

  context.drawImage(bitmap, 0, 0);
  bitmap.close();

  for (const quality of QUALITIES) {
    const blob = await canvasToWebp(canvas, quality);

    if (!blob) {
      continue;
    }

    if (blob.size <= MAX_BYTES) {
      const name = file.name.replace(/\.[^.]+$/, "") || "image";
      return new File([blob], `${name}.webp`, {
        type: "image/webp",
        lastModified: Date.now(),
      });
    }
  }

  throw new Error(
    "This image is still larger than 4 MB at the lowest quality. Please choose a smaller image.",
  );
}
