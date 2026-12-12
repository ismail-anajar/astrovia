"use client";

import Image from "next/image";
import { useRef, useState } from "react";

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

  return (
    <div className="admin-field">
      <span>{label}</span>
      <input type="hidden" name={name} value={image} />
      <input type="hidden" name={keyName} value={imageKey} />

      {image ? (
        <div className="admin-preview">
          <Image
            src={image}
            alt="Selected upload"
            width={120}
            height={90}
            unoptimized
          />
          <div className="admin-preview-meta">
            <strong>{image.split("/").pop()}</strong>
            <span>WebP, original dimensions preserved</span>
          </div>
        </div>
      ) : (
        <p className="admin-preview-meta">
          No image selected. Uploads are converted to WebP in the browser.
        </p>
      )}

      <div className="admin-upload-actions">
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={(event) => handleFile(event.target.files?.[0])}
          disabled={busy}
        />
        {image && (
          <button
            type="button"
            className="admin-btn-secondary"
            onClick={() => {
              setImage("");
              setImageKey("");
            }}
          >
            Remove
          </button>
        )}
        {busy && <span className="admin-preview-meta">Converting and uploading...</span>}
      </div>

      {error && (
        <small className="form-error" role="alert">
          {error}
        </small>
      )}
    </div>
  );
}
