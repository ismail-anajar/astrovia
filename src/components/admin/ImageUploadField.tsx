"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import { ImageIcon } from "lucide-react";

import { Button } from "@/components/admin/ui/button";
import { Input } from "@/components/admin/ui/input";
import { Label } from "@/components/admin/ui/label";
import { convertImageToWebP } from "@/lib/image-webp";
import { useUploadThing } from "@/lib/uploadthing-client";

type ImageUploadFieldProps = {
  defaultImage?: string | null;
  defaultImageKey?: string | null;
  label?: string;
  name?: string;
  keyName?: string;
};

export default function ImageUploadField({
  defaultImage,
  defaultImageKey,
  label = "Image",
  name = "image",
  keyName = "imageKey",
}: ImageUploadFieldProps) {
  const [image, setImage] = useState(defaultImage ?? "");
  const [imageKey, setImageKey] = useState(defaultImageKey ?? "");
  const [error, setError] = useState("");
  const [localBusy, setLocalBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const { startUpload, isUploading } = useUploadThing("imageUploader", {
    onClientUploadComplete: (files) => {
      const file = files[0];
      if (!file) return;

      setImage(file.ufsUrl);
      setImageKey(file.key);
      setError("");
    },
    onUploadError: (uploadError) => {
      setError(uploadError.message);
    },
  });

  const busy = localBusy || isUploading;

  async function handleFile(file: File | undefined) {
    if (!file) return;

    setError("");
    setLocalBusy(true);

    try {
      const webp = await convertImageToWebP(file);
      await startUpload([webp]);
    } catch (conversionError) {
      setError(
        conversionError instanceof Error
          ? conversionError.message
          : "Could not process this image.",
      );
    } finally {
      setLocalBusy(false);
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  }

  const fileName = image ? image.split("/").pop() : "";

  return (
    <div className="grid gap-2">
      <Label htmlFor={`${name}-file`}>{label}</Label>
      <input type="hidden" name={name} value={image} />
      <input type="hidden" name={keyName} value={imageKey} />

      {image ? (
        <div className="flex items-center gap-4 rounded-2xl border bg-muted/30 p-3">
          <Image
            src={image}
            alt="Selected upload"
            width={120}
            height={90}
            unoptimized
            className="h-[72px] w-24 rounded-xl object-cover ring-1 ring-foreground/5"
          />
          <div className="grid min-w-0 flex-1 gap-0.5">
            <span className="truncate text-sm font-medium">{fileName}</span>
            <span className="text-xs text-muted-foreground">
              WebP, original dimensions preserved
            </span>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setImage("");
              setImageKey("");
            }}
          >
            Remove
          </Button>
        </div>
      ) : (
        <div className="flex items-center gap-3 rounded-2xl border border-dashed px-4 py-6 text-sm text-muted-foreground">
          <ImageIcon className="size-5 shrink-0" />
          No image selected. Uploads are converted to WebP in the browser.
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <Input
          ref={inputRef}
          id={`${name}-file`}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={(event) => handleFile(event.target.files?.[0])}
          disabled={busy}
          className="max-w-xs cursor-pointer"
        />
        {busy ? (
          <span className="text-xs text-muted-foreground">
            Converting and uploading...
          </span>
        ) : null}
      </div>

      {error ? (
        <p className="text-xs font-medium text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
