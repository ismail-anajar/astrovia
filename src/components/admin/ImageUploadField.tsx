"use client";

import Image from "@/components/shared/AppImage";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

import { cn } from "cn";
import {
  CloudUploadIcon,
  ImageIcon,
  LoaderCircleIcon,
  RefreshCwIcon,
  TrashIcon,
} from "lucide-react";

import { Button } from "@/components/admin/ui/button";
import { Label } from "@/components/admin/ui/label";
import { convertImageToWebP } from "@/lib/image-webp";
import { useUploadThing } from "@/lib/uploadthing-client";

type ImageUploadFieldProps = {
  defaultImage?: string | null;
  defaultImageKey?: string | null;
  /** Controlled value. Pair with `onChange` to keep the image in form state. */
  value?: string | null;
  valueKey?: string | null;
  onChange?: (image: string, key: string) => void;
  /** Custom removal handler (e.g. deleting a gallery item). */
  onRemove?: () => void;
  /** Control rendered before the label (e.g. a drag handle). */
  leadingAction?: ReactNode;
  /** Extra controls rendered beside the label status. */
  headerActions?: ReactNode;
  label?: string;
  name?: string;
  keyName?: string;
};

export default function ImageUploadField({
  defaultImage,
  defaultImageKey,
  value,
  valueKey,
  onChange,
  onRemove,
  leadingAction,
  headerActions,
  label = "Image",
  name = "image",
  keyName = "imageKey",
}: ImageUploadFieldProps) {
  const [image, setImage] = useState(defaultImage ?? "");
  const [imageKey, setImageKey] = useState(defaultImageKey ?? "");
  const [error, setError] = useState("");
  const [localBusy, setLocalBusy] = useState(false);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const onChangeRef = useRef(onChange);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  const controlled = Boolean(onChange);
  const currentImage = controlled ? (value ?? "") : image;
  const currentKey = controlled ? (valueKey ?? "") : imageKey;

  const { startUpload, isUploading } = useUploadThing("imageUploader", {
    onClientUploadComplete: (files) => {
      const file = files[0];
      if (!file) return;

      if (onChangeRef.current) {
        onChangeRef.current(file.ufsUrl, file.key);
      } else {
        setImage(file.ufsUrl);
        setImageKey(file.key);
      }
      setError("");
    },
    onUploadError: (uploadError) => {
      setError(uploadError.message);
    },
  });

  const busy = localBusy || isUploading;
  const fileName = currentImage ? currentImage.split("/").pop() : "";

  function openPicker() {
    if (!busy) inputRef.current?.click();
  }

  function removeImage() {
    if (onRemove) {
      onRemove();
    } else if (onChangeRef.current) {
      onChangeRef.current("", "");
    } else {
      setImage("");
      setImageKey("");
    }
    setError("");
  }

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
    <div className="grid gap-2">
      <div className="flex min-h-7 items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-1.5">
          {leadingAction}
          <Label htmlFor={`${name}-file`} className="truncate">
            {label}
          </Label>
        </div>
        <div className="flex items-center gap-1">
          {headerActions}
          {currentImage ? (
            <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
              Uploaded
            </span>
          ) : null}
        </div>
      </div>

      {controlled ? null : (
        <>
          <input type="hidden" name={name} value={currentImage} />
          <input type="hidden" name={keyName} value={currentKey} />
        </>
      )}

      <input
        ref={inputRef}
        id={`${name}-file`}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={(event) => handleFile(event.target.files?.[0])}
        disabled={busy}
        className="sr-only"
      />

      {currentImage ? (
        <div className="group relative overflow-hidden rounded-2xl border bg-muted/30 shadow-sm">
          <div className="relative aspect-[16/9] w-full">
            <Image
              src={currentImage}
              alt=""
              fill
              unoptimized
              sizes="(max-width: 1280px) 100vw, 420px"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-3 text-white">
              <div className="grid min-w-0 gap-0.5">
                <span className="truncate text-sm font-medium">{fileName}</span>
                <span className="text-[11px] text-white/70">
                  WebP · original dimensions
                </span>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  onClick={openPicker}
                  disabled={busy}
                >
                  <RefreshCwIcon />
                  Replace
                </Button>
                <Button
                  type="button"
                  size="icon-sm"
                  variant="destructive"
                  onClick={removeImage}
                  disabled={busy}
                  aria-label="Remove image"
                >
                  <TrashIcon />
                </Button>
              </div>
            </div>

            {busy ? (
              <div className="absolute inset-0 grid place-items-center bg-background/70 backdrop-blur-sm">
                <span className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <LoaderCircleIcon className="size-4 animate-spin" />
                  Converting and uploading...
                </span>
              </div>
            ) : null}
          </div>
        </div>
      ) : (
        <div
          onClick={openPicker}
          onDragEnter={(event) => {
            event.preventDefault();
            if (!busy) setDragging(true);
          }}
          onDragOver={(event) => {
            event.preventDefault();
            if (!busy) setDragging(true);
          }}
          onDragLeave={(event) => {
            const nextTarget = event.relatedTarget as Node | null;
            if (!nextTarget || !event.currentTarget.contains(nextTarget)) {
              setDragging(false);
            }
          }}
          onDrop={(event) => {
            event.preventDefault();
            setDragging(false);
            if (!busy) handleFile(event.dataTransfer.files?.[0]);
          }}
          className={cn(
            "relative grid min-h-44 cursor-pointer place-items-center gap-3 rounded-2xl border-2 border-dashed px-6 py-8 text-center transition-colors",
            dragging
              ? "border-primary bg-primary/5"
              : "border-border bg-muted/20 hover:border-primary/40 hover:bg-muted/40",
            busy && "pointer-events-none opacity-80",
          )}
        >
          <span className="grid size-12 place-items-center rounded-2xl bg-background text-muted-foreground shadow-sm ring-1 ring-foreground/5">
            {dragging ? (
              <CloudUploadIcon className="size-6" />
            ) : (
              <ImageIcon className="size-6" />
            )}
          </span>
          <span className="grid gap-1">
            <span className="text-sm font-medium">
              {dragging
                ? "Drop the image here"
                : "Drag and drop an image here"}
            </span>
            <span className="text-xs text-muted-foreground">
              JPG, PNG, or WebP · converted to WebP automatically · max 4 MB
            </span>
          </span>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={(event) => {
              event.stopPropagation();
              openPicker();
            }}
            disabled={busy}
          >
            <CloudUploadIcon />
            Browse files
          </Button>

          {busy ? (
            <div className="absolute inset-0 grid place-items-center rounded-2xl bg-background/70 backdrop-blur-sm">
              <span className="flex items-center gap-2 text-sm font-medium text-foreground">
                <LoaderCircleIcon className="size-4 animate-spin" />
                Converting and uploading...
              </span>
            </div>
          ) : null}
        </div>
      )}

      {error ? (
        <p className="text-xs font-medium text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
