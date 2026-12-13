"use client";

import { useId, type ReactNode } from "react";

import { cn } from "cn";
import {
  CircleQuestionMarkIcon,
  GlobeIcon,
  ImageIcon,
  LayoutGridIcon,
  ListOrderedIcon,
  MegaphoneIcon,
  PlusIcon,
  SearchIcon,
  SparklesIcon,
  Trash2Icon,
  WandSparklesIcon,
} from "lucide-react";

import { siteConfig } from "@/config/site";
import ImageUploadField from "@/components/admin/ImageUploadField";
import { FormField } from "@/components/admin/FormBits";
import { Badge } from "@/components/admin/ui/badge";
import { Button } from "@/components/admin/ui/button";
import { Input } from "@/components/admin/ui/input";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/admin/ui/tabs";
import { Textarea } from "@/components/admin/ui/textarea";
import { getServiceDetailStatus } from "@/lib/service-detail-progress";
import type {
  ServiceDetailContent,
  ServiceDetailImage,
} from "@/types/service-detail-dt";

const siteHost = siteConfig.url.replace(/^https?:\/\//, "");

type TextFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  maxLength?: number;
  hint?: ReactNode;
  placeholder?: string;
};

function TextField({
  label,
  value,
  onChange,
  maxLength = 200,
  hint,
  placeholder,
}: TextFieldProps) {
  const id = useId();

  return (
    <FormField label={label} htmlFor={id} hint={hint}>
      <Input
        id={id}
        value={value}
        maxLength={maxLength}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
    </FormField>
  );
}

function TextAreaField({
  label,
  value,
  onChange,
  maxLength = 2000,
  hint,
  placeholder,
}: TextFieldProps) {
  const id = useId();

  return (
    <FormField label={label} htmlFor={id} hint={hint}>
      <Textarea
        id={id}
        value={value}
        maxLength={maxLength}
        placeholder={placeholder}
        className="min-h-24"
        onChange={(event) => onChange(event.target.value)}
      />
    </FormField>
  );
}

type RepeaterProps<T> = {
  items: T[];
  onChange: (items: T[]) => void;
  create: () => T;
  renderItem: (item: T, update: (next: T) => void) => ReactNode;
  addLabel: string;
  itemLabel?: (index: number) => string;
  emptyTitle?: string;
  emptyHint?: string;
};

function Repeater<T>({
  items,
  onChange,
  create,
  renderItem,
  addLabel,
  itemLabel,
  emptyTitle,
  emptyHint,
}: RepeaterProps<T>) {
  const labelFor = (index: number) =>
    itemLabel ? itemLabel(index) : `Item ${index + 1}`;

  return (
    <div className="grid gap-3">
      {items.length === 0 ? (
        <div className="grid justify-items-center gap-1.5 rounded-xl border border-dashed bg-muted/10 px-4 py-7 text-center">
          <span className="grid size-9 place-items-center rounded-2xl bg-background text-muted-foreground ring-1 ring-foreground/5">
            <PlusIcon className="size-4" />
          </span>
          <p className="text-sm font-medium">
            {emptyTitle ?? "Nothing added yet"}
          </p>
          <p className="max-w-sm text-xs text-muted-foreground">
            {emptyHint ?? "Use the button below to add the first item."}
          </p>
        </div>
      ) : null}

      {items.map((item, index) => (
        <div
          key={index}
          className="grid gap-3 rounded-xl border bg-background p-3 shadow-xs transition-[border-color,box-shadow] focus-within:border-ring/40 focus-within:shadow-sm"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="flex min-w-0 items-center gap-2">
              <span className="grid size-6 shrink-0 place-items-center rounded-lg bg-muted text-[11px] font-semibold tabular-nums text-muted-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="truncate text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {labelFor(index)}
              </span>
            </span>
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              className="shrink-0 text-muted-foreground hover:text-destructive"
              aria-label={`Remove ${labelFor(index)}`}
              onClick={() =>
                onChange(items.filter((_, itemIndex) => itemIndex !== index))
              }
            >
              <Trash2Icon />
            </Button>
          </div>
          {renderItem(item, (next) =>
            onChange(
              items.map((current, itemIndex) =>
                itemIndex === index ? next : current,
              ),
            ),
          )}
        </div>
      ))}

      <Button
        type="button"
        variant="outline"
        size="sm"
        className="w-full border-dashed"
        onClick={() => onChange([...items, create()])}
      >
        <PlusIcon />
        {addLabel}
      </Button>
    </div>
  );
}

type SectionProps = {
  title: string;
  description?: string;
  status?: "visible" | "hidden";
  action?: ReactNode;
  children: ReactNode;
};

function Section({
  title,
  description,
  status,
  action,
  children,
}: SectionProps) {
  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="grid gap-1">
          <h3 className="text-sm font-semibold">{title}</h3>
          {description ? (
            <p className="max-w-prose text-xs text-muted-foreground">
              {description}
            </p>
          ) : null}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {action}
          {status ? (
            <Badge
              variant="outline"
              className={cn(
                "gap-1.5 border-transparent bg-muted text-muted-foreground",
                status === "visible" &&
                  "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
              )}
            >
              <span
                className={cn(
                  "size-1.5 rounded-full",
                  status === "visible"
                    ? "bg-emerald-500"
                    : "bg-muted-foreground/40",
                )}
                aria-hidden="true"
              />
              {status === "visible" ? "On page" : "Not shown"}
            </Badge>
          ) : null}
        </div>
      </div>
      {children}
    </div>
  );
}

function ImageField({
  label,
  name,
  image,
  onChange,
  hint,
}: {
  label: string;
  name: string;
  image: ServiceDetailImage;
  onChange: (image: ServiceDetailImage) => void;
  hint?: ReactNode;
}) {
  return (
    <div className="grid gap-3">
      <ImageUploadField
        label={label}
        name={name}
        value={image.src}
        valueKey={image.key}
        onChange={(src, key) =>
          onChange({ ...image, src, key: key || undefined })
        }
      />
      <TextField
        label={`${label} alt text`}
        value={image.alt}
        maxLength={300}
        hint="Describe the image for screen readers and search engines."
        onChange={(alt) => onChange({ ...image, alt })}
      />
      {hint ? (
        <p className="-mt-1 text-xs text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  );
}

function TabDot({ complete }: { complete: boolean }) {
  return (
    <span
      className={cn(
        "size-1.5 rounded-full transition-colors",
        complete ? "bg-emerald-500" : "bg-foreground/20",
      )}
      aria-hidden="true"
    />
  );
}

function CharacterCounter({
  length,
  recommended,
}: {
  length: number;
  recommended: number;
}) {
  return (
    <span
      className={cn(
        "tabular-nums",
        length > recommended && "font-medium text-amber-600 dark:text-amber-400",
      )}
    >
      {length}/{recommended}
    </span>
  );
}

type ServiceDetailFieldsProps = {
  value: ServiceDetailContent;
  onChange: (value: ServiceDetailContent) => void;
  serviceTitle?: string;
  serviceDescription?: string;
  slug?: string;
};

export default function ServiceDetailFields({
  value,
  onChange,
  serviceTitle = "",
  serviceDescription = "",
  slug = "",
}: ServiceDetailFieldsProps) {
  const status = getServiceDetailStatus(value);

  const setHero = (patch: Partial<ServiceDetailContent["hero"]>) =>
    onChange({ ...value, hero: { ...value.hero, ...patch } });
  const setProcess = (patch: Partial<ServiceDetailContent["process"]>) =>
    onChange({ ...value, process: { ...value.process, ...patch } });
  const setOfferings = (patch: Partial<ServiceDetailContent["offerings"]>) =>
    onChange({ ...value, offerings: { ...value.offerings, ...patch } });
  const setFaq = (patch: Partial<ServiceDetailContent["faq"]>) =>
    onChange({ ...value, faq: { ...value.faq, ...patch } });
  const setMessage = (patch: Partial<ServiceDetailContent["message"]>) =>
    onChange({ ...value, message: { ...value.message, ...patch } });
  const setCta = (patch: Partial<ServiceDetailContent["cta"]>) =>
    onChange({ ...value, cta: { ...value.cta, ...patch } });

  function useServiceBasics() {
    setHero({
      eyebrow: value.hero.eyebrow.trim() || serviceTitle,
      title: value.hero.title.trim() || serviceTitle,
      intro: value.hero.intro.trim() || serviceDescription,
    });
  }

  function fillSearchDetails() {
    onChange({
      ...value,
      metaTitle: value.metaTitle.trim() || serviceTitle,
      metaDescription: value.metaDescription.trim() || serviceDescription,
    });
  }

  const previewTitle =
    value.metaTitle.trim() ||
    serviceTitle.trim() ||
    value.hero.title.trim() ||
    "Service title";
  const previewDescription =
    value.metaDescription.trim() ||
    serviceDescription.trim() ||
    value.hero.intro.trim() ||
    "A short description of this service will appear here.";

  return (
    <Tabs defaultValue="hero" className="gap-5">
      <TabsList
        className="flex h-auto w-full flex-wrap justify-start gap-1 rounded-2xl bg-muted/60 p-1"
        style={{ height: "auto" }}
      >
        <TabsTrigger
          value="hero"
          className="flex-none gap-1.5 px-2"
          title="Hero section"
        >
          <SparklesIcon />
          Hero
          <TabDot complete={status.hero} />
        </TabsTrigger>
        <TabsTrigger
          value="banner"
          className="flex-none gap-1.5 px-2"
          title="Banner image"
        >
          <ImageIcon />
          Banner
          <TabDot complete={status.banner} />
        </TabsTrigger>
        <TabsTrigger
          value="process"
          className="flex-none gap-1.5 px-2"
          title="Process steps"
        >
          <ListOrderedIcon />
          Process
          <TabDot complete={status.process} />
        </TabsTrigger>
        <TabsTrigger
          value="offerings"
          className="flex-none gap-1.5 px-2"
          title="Offerings"
        >
          <LayoutGridIcon />
          Offerings
          <TabDot complete={status.offerings} />
        </TabsTrigger>
        <TabsTrigger
          value="faq"
          className="flex-none gap-1.5 px-2"
          title="Frequently asked questions"
        >
          <CircleQuestionMarkIcon />
          FAQ
          <TabDot complete={status.faq} />
        </TabsTrigger>
        <TabsTrigger
          value="closing"
          className="flex-none gap-1.5 px-2"
          title="Message banner and closing call to action"
        >
          <MegaphoneIcon />
          Closing
          <TabDot complete={status.closing} />
        </TabsTrigger>
        <TabsTrigger
          value="seo"
          className="flex-none gap-1.5 px-2"
          title="Search and ordering"
        >
          <SearchIcon />
          SEO
          <TabDot complete={status.seo} />
        </TabsTrigger>
      </TabsList>

      <TabsContent value="hero">
        <Section
          title="Hero"
          description="The first screen of the service page. Empty fields fall back to the service basics."
          action={
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={useServiceBasics}
              disabled={!serviceTitle && !serviceDescription}
              title="Fill empty fields from the service title and description."
            >
              <SparklesIcon />
              Use service basics
            </Button>
          }
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              label="Eyebrow"
              value={value.hero.eyebrow}
              maxLength={120}
              placeholder="Branding"
              onChange={(eyebrow) => setHero({ eyebrow })}
            />
            <TextField
              label="Button label"
              value={value.hero.ctaLabel}
              maxLength={120}
              placeholder="Start a project"
              onChange={(ctaLabel) => setHero({ ctaLabel })}
            />
          </div>
          <TextField
            label="Title"
            value={value.hero.title}
            placeholder="Brands built to be remembered"
            hint="Falls back to the service title."
            onChange={(title) => setHero({ title })}
          />
          <TextAreaField
            label="Intro"
            value={value.hero.intro}
            placeholder="A short, specific paragraph about what this service delivers."
            hint="Falls back to the service description."
            onChange={(intro) => setHero({ intro })}
          />
          <div className="grid gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-medium">Highlights</span>
              <span className="text-xs text-muted-foreground">
                {value.hero.highlights.length} added
              </span>
            </div>
            <Repeater
              items={value.hero.highlights}
              onChange={(highlights) => setHero({ highlights })}
              create={() => ""}
              addLabel="Add highlight"
              itemLabel={(index) => `Highlight ${index + 1}`}
              emptyTitle="No highlights yet"
              emptyHint="Short proof points shown beside the hero. You can leave this empty."
              renderItem={(highlight, update) => (
                <Input
                  value={highlight}
                  maxLength={120}
                  placeholder="Strategy-led design"
                  onChange={(event) => update(event.target.value)}
                />
              )}
            />
          </div>
          <ImageField
            label="Hero image"
            name="heroImage"
            image={value.hero.image}
            hint="Leave empty to use the cover image."
            onChange={(image) => setHero({ image })}
          />
        </Section>
      </TabsContent>

      <TabsContent value="banner">
        <Section
          title="Banner"
          description="A wide image below the hero. Add an image to show this band."
          status={status.banner ? "visible" : "hidden"}
        >
          <ImageField
            label="Banner image"
            name="bannerImage"
            image={value.banner}
            hint="Use a wide crop, for example 1900 × 820."
            onChange={(banner) => onChange({ ...value, banner })}
          />
        </Section>
      </TabsContent>

      <TabsContent value="process">
        <Section
          title="Process"
          description="Numbered steps that explain how you work. Leave the list empty to hide the section."
          status={status.process ? "visible" : "hidden"}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              label="Eyebrow"
              value={value.process.eyebrow}
              maxLength={120}
              placeholder="Our process"
              onChange={(eyebrow) => setProcess({ eyebrow })}
            />
            <TextField
              label="Title"
              value={value.process.title}
              placeholder="From first call to launch"
              onChange={(title) => setProcess({ title })}
            />
          </div>
          <TextAreaField
            label="Intro"
            value={value.process.description}
            placeholder="Set expectations for how the engagement runs."
            onChange={(description) => setProcess({ description })}
          />
          <Repeater
            items={value.process.steps}
            onChange={(steps) => setProcess({ steps })}
            create={() => ({ title: "", description: "" })}
            addLabel="Add step"
            itemLabel={(index) => `Step ${index + 1}`}
            emptyTitle="No steps yet"
            emptyHint="Add the first step to show the process section on the page."
            renderItem={(step, update) => (
              <>
                <TextField
                  label="Title"
                  value={step.title}
                  placeholder="Discovery"
                  onChange={(title) => update({ ...step, title })}
                />
                <TextAreaField
                  label="Description"
                  value={step.description}
                  placeholder="What happens in this step and what the client gets."
                  onChange={(description) => update({ ...step, description })}
                />
              </>
            )}
          />
        </Section>
      </TabsContent>

      <TabsContent value="offerings">
        <Section
          title="Offerings"
          description="The capabilities grid. Leave the list empty to hide the section."
          status={status.offerings ? "visible" : "hidden"}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              label="Eyebrow"
              value={value.offerings.eyebrow}
              maxLength={120}
              placeholder="What we offer"
              onChange={(eyebrow) => setOfferings({ eyebrow })}
            />
            <TextField
              label="Title"
              value={value.offerings.title}
              placeholder="Everything this service includes"
              onChange={(title) => setOfferings({ title })}
            />
          </div>
          <TextAreaField
            label="Intro"
            value={value.offerings.intro}
            placeholder="A short introduction to the deliverables below."
            onChange={(intro) => setOfferings({ intro })}
          />
          <Repeater
            items={value.offerings.items}
            onChange={(items) => setOfferings({ items })}
            create={() => ({ title: "", description: "" })}
            addLabel="Add offering"
            itemLabel={(index) => `Offering ${index + 1}`}
            emptyTitle="No offerings yet"
            emptyHint="Add the first deliverable to show the offerings grid."
            renderItem={(item, update) => (
              <>
                <TextField
                  label="Title"
                  value={item.title}
                  placeholder="Brand strategy"
                  onChange={(title) => update({ ...item, title })}
                />
                <TextAreaField
                  label="Description"
                  value={item.description}
                  placeholder="What this deliverable covers."
                  onChange={(description) =>
                    update({ ...item, description })
                  }
                />
              </>
            )}
          />
        </Section>
      </TabsContent>

      <TabsContent value="faq">
        <Section
          title="FAQ"
          description="Common questions about this service. Leave the list empty to hide the section."
          status={status.faq ? "visible" : "hidden"}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              label="Eyebrow"
              value={value.faq.eyebrow}
              maxLength={120}
              placeholder="Good to know"
              onChange={(eyebrow) => setFaq({ eyebrow })}
            />
            <TextField
              label="Title"
              value={value.faq.title}
              placeholder="Questions we hear often"
              onChange={(title) => setFaq({ title })}
            />
          </div>
          <Repeater
            items={value.faq.items}
            onChange={(items) => setFaq({ items })}
            create={() => ({ question: "", answer: "" })}
            addLabel="Add question"
            itemLabel={(index) => `Question ${index + 1}`}
            emptyTitle="No questions yet"
            emptyHint="Add the first question to show the FAQ section."
            renderItem={(item, update) => (
              <>
                <TextField
                  label="Question"
                  value={item.question}
                  maxLength={500}
                  placeholder="How long does a project take?"
                  onChange={(question) => update({ ...item, question })}
                />
                <TextAreaField
                  label="Answer"
                  value={item.answer}
                  maxLength={5000}
                  placeholder="A clear, direct answer."
                  onChange={(answer) => update({ ...item, answer })}
                />
              </>
            )}
          />
        </Section>
      </TabsContent>

      <TabsContent value="closing">
        <div className="grid gap-8">
          <Section
            title="Message banner"
            description="A full-width image with an overlaid message. Add an image to show it."
            status={status.closing ? "visible" : "hidden"}
          >
            <TextField
              label="Eyebrow"
              value={value.message.eyebrow}
              maxLength={120}
              placeholder="Cut with intent"
              onChange={(eyebrow) => setMessage({ eyebrow })}
            />
            <TextField
              label="Title"
              value={value.message.title}
              placeholder="A sentence worth pausing for"
              onChange={(title) => setMessage({ title })}
            />
            <TextAreaField
              label="Description"
              value={value.message.description}
              placeholder="Support the message with one or two sentences."
              onChange={(description) => setMessage({ description })}
            />
            <ImageField
              label="Background image"
              name="messageImage"
              image={value.message.image}
              hint="The image sits behind the message, so choose a calm area for text."
              onChange={(image) => setMessage({ image })}
            />
          </Section>

          <Section
            title="Closing CTA"
            description="The final call to action at the bottom of the page."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField
                label="Eyebrow"
                value={value.cta.eyebrow}
                maxLength={120}
                placeholder="Ready when you are"
                onChange={(eyebrow) => setCta({ eyebrow })}
              />
              <TextField
                label="Button label"
                value={value.cta.buttonLabel}
                maxLength={120}
                placeholder="Start the conversation"
                onChange={(buttonLabel) => setCta({ buttonLabel })}
              />
            </div>
            <TextField
              label="Title"
              value={value.cta.title}
              placeholder="Let's build it together."
              onChange={(title) => setCta({ title })}
            />
            <TextAreaField
              label="Description"
              value={value.cta.description}
              placeholder="A short closing line that invites the next step."
              onChange={(description) => setCta({ description })}
            />
          </Section>
        </div>
      </TabsContent>

      <TabsContent value="seo">
        <Section
          title="Search and ordering"
          description="Used for page metadata, structured data, and the number shown in the hero."
          action={
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={fillSearchDetails}
              disabled={!serviceTitle && !serviceDescription}
              title="Fill empty fields from the service title and description."
            >
              <WandSparklesIcon />
              Use service basics
            </Button>
          }
        >
          <div className="overflow-hidden rounded-2xl border bg-card">
            <div className="flex items-center gap-2 border-b bg-muted/30 px-4 py-2.5 text-xs font-medium text-muted-foreground">
              <SearchIcon className="size-3.5" />
              Google preview
            </div>
            <div className="grid gap-1 px-4 py-4">
              <div className="flex flex-wrap items-center gap-1 text-xs text-muted-foreground">
                <GlobeIcon className="size-3.5" />
                <span>{siteHost}</span>
                <span aria-hidden="true">›</span>
                <span>services</span>
                <span aria-hidden="true">›</span>
                <span className="truncate">{slug || "your-service"}</span>
              </div>
              <p className="line-clamp-1 text-[15px] font-medium text-[#1a0dab] dark:text-blue-400">
                {previewTitle}
              </p>
              <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                {previewDescription}
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              label="Page number"
              value={value.index}
              maxLength={20}
              placeholder="01"
              hint="Shown beside the service title. Left empty, it follows the service order."
              onChange={(index) => onChange({ ...value, index })}
            />
            <TextField
              label="Social title"
              value={value.metaTitle}
              maxLength={200}
              placeholder={serviceTitle || "Branding services"}
              hint={
                <span className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                  <span>Falls back to the service title.</span>
                  <CharacterCounter
                    length={value.metaTitle.length}
                    recommended={60}
                  />
                </span>
              }
              onChange={(metaTitle) => onChange({ ...value, metaTitle })}
            />
          </div>
          <TextAreaField
            label="Social description"
            value={value.metaDescription}
            maxLength={500}
            placeholder={serviceDescription || "A short summary for search results."}
            hint={
              <span className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <span>Falls back to the hero intro.</span>
                <CharacterCounter
                  length={value.metaDescription.length}
                  recommended={160}
                />
              </span>
            }
            onChange={(metaDescription) =>
              onChange({ ...value, metaDescription })
            }
          />
          <div className="grid gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-medium">Keywords</span>
              <span className="text-xs text-muted-foreground">
                {value.keywords.length} added
              </span>
            </div>
            <Repeater
              items={value.keywords}
              onChange={(keywords) => onChange({ ...value, keywords })}
              create={() => ""}
              addLabel="Add keyword"
              itemLabel={(index) => `Keyword ${index + 1}`}
              emptyTitle="No keywords yet"
              emptyHint="Add terms people might search for. Empty rows are ignored when you save."
              renderItem={(keyword, update) => (
                <Input
                  value={keyword}
                  maxLength={120}
                  placeholder="brand strategy"
                  onChange={(event) => update(event.target.value)}
                />
              )}
            />
          </div>
        </Section>
      </TabsContent>
    </Tabs>
  );
}
