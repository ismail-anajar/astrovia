"use client";

import { useActionState, useState } from "react";
import { LoaderCircleIcon, SaveIcon } from "lucide-react";

import {
  saveServicesPageContent,
  type AdminFormState,
} from "@/app/(admin)/admin/actions/content";
import ImageUploadField from "@/components/admin/ImageUploadField";
import { FormError, FormField } from "@/components/admin/FormBits";
import { Button } from "@/components/admin/ui/button";
import { Input } from "@/components/admin/ui/input";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/admin/ui/tabs";
import { Textarea } from "@/components/admin/ui/textarea";

const initialState: AdminFormState = { status: "idle", message: "" };

type ServicesPageFormProps = {
  defaultValues: {
    introTitle: string;
    scrollLabel: string;
    bannerImage: string;
    bannerImageKey: string;
    bannerAlt: string;
    sectionTitle: string;
    galleryTitle: string;
    galleryLink: string;
    galleryLinkLabel: string;
    galleryImages: string[];
  };
};

export default function ServicesPageForm({
  defaultValues,
}: ServicesPageFormProps) {
  const [state, formAction, isPending] = useActionState(
    saveServicesPageContent,
    initialState,
  );
  const [banner, setBanner] = useState({
    src: defaultValues.bannerImage,
    key: defaultValues.bannerImageKey,
  });
  const [galleryImages, setGalleryImages] = useState(() =>
    Array.from({ length: 18 }, (_, index) =>
      defaultValues.galleryImages[index] ?? "",
    ),
  );

  function setGalleryImage(index: number, src: string) {
    setGalleryImages((current) =>
      current.map((image, imageIndex) =>
        imageIndex === index ? src : image,
      ),
    );
  }

  return (
    <>
      {state.status === "error" ? <FormError message={state.message} /> : null}
      <form action={formAction} className="grid gap-5" id="services-page-form">
          <input type="hidden" name="bannerImage" value={banner.src} />
          <input type="hidden" name="bannerImageKey" value={banner.key} />
          <input
            type="hidden"
            name="galleryImagesText"
            value={galleryImages.filter(Boolean).join("\n")}
          />

          <Tabs defaultValue="content" className="gap-5">
            <TabsList variant="line" className="w-full justify-start">
              <TabsTrigger value="content" className="flex-none px-3">
                Page content
              </TabsTrigger>
              <TabsTrigger value="gallery" className="flex-none px-3">
                Gallery ({galleryImages.filter(Boolean).length}/18)
              </TabsTrigger>
            </TabsList>

            <TabsContent value="content" className="grid gap-5">
          <div className="grid gap-5 lg:grid-cols-2">
            <FormField
              label="Intro title"
              htmlFor="introTitle"
              error={state.fieldErrors?.introTitle?.[0]}
            >
              <Textarea
                id="introTitle"
                name="introTitle"
                defaultValue={defaultValues.introTitle}
                maxLength={300}
                required
              />
            </FormField>
            <FormField
              label="Scroll link label"
              htmlFor="scrollLabel"
              error={state.fieldErrors?.scrollLabel?.[0]}
            >
              <Input
                id="scrollLabel"
                name="scrollLabel"
                defaultValue={defaultValues.scrollLabel}
                maxLength={100}
                required
              />
            </FormField>
          </div>

          <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
            <FormField
              label="Services section title"
              htmlFor="sectionTitle"
              error={state.fieldErrors?.sectionTitle?.[0]}
              hint="Put one line in each row."
            >
              <Textarea
                id="sectionTitle"
                name="sectionTitle"
                defaultValue={defaultValues.sectionTitle}
                maxLength={600}
                className="min-h-28"
                required
              />
            </FormField>
            <ImageUploadField
              label="Banner image"
              value={banner.src}
              valueKey={banner.key}
              onChange={(src, key) => setBanner({ src, key })}
            />
          </div>

          <FormField
            label="Banner alternative text"
            htmlFor="bannerAlt"
            error={state.fieldErrors?.bannerAlt?.[0]}
          >
            <Input
              id="bannerAlt"
              name="bannerAlt"
              defaultValue={defaultValues.bannerAlt}
              maxLength={300}
            />
          </FormField>

          <div className="grid gap-5 lg:grid-cols-3">
            <FormField
              label="Gallery title"
              htmlFor="galleryTitle"
              error={state.fieldErrors?.galleryTitle?.[0]}
              hint="Put one line in each row."
            >
              <Textarea
                id="galleryTitle"
                name="galleryTitle"
                defaultValue={defaultValues.galleryTitle}
                maxLength={200}
                required
              />
            </FormField>
            <FormField
              label="Gallery link"
              htmlFor="galleryLink"
              error={state.fieldErrors?.galleryLink?.[0]}
            >
              <Input
                id="galleryLink"
                name="galleryLink"
                defaultValue={defaultValues.galleryLink}
                maxLength={300}
                required
              />
            </FormField>
            <FormField
              label="Gallery button label"
              htmlFor="galleryLinkLabel"
              error={state.fieldErrors?.galleryLinkLabel?.[0]}
            >
              <Input
                id="galleryLinkLabel"
                name="galleryLinkLabel"
                defaultValue={defaultValues.galleryLinkLabel}
                maxLength={100}
                required
              />
            </FormField>
          </div>

            </TabsContent>

            <TabsContent value="gallery" className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
              {galleryImages.map((image, index) => (
                <ImageUploadField
                  key={index}
                  label={`Gallery ${index + 1}`}
                  value={image}
                  onChange={(src) => setGalleryImage(index, src)}
                />
              ))}
            </TabsContent>
          </Tabs>

          <div className="sticky bottom-0 flex justify-end border-t bg-popover pb-1 pt-4">
            <Button type="submit" disabled={isPending}>
              {isPending ? (
                <LoaderCircleIcon className="animate-spin" />
              ) : (
                <SaveIcon />
              )}
              {isPending ? "Saving..." : "Save page content"}
            </Button>
          </div>
      </form>
    </>
  );
}
