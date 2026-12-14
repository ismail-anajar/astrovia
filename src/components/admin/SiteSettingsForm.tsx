"use client";

import {
  type Dispatch,
  type SetStateAction,
  useActionState,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  ChevronDownIcon,
  Globe2Icon,
  LightbulbIcon,
  LinkIcon,
  LoaderCircleIcon,
  Music2Icon,
  PlusIcon,
  RotateCcwIcon,
  SaveIcon,
  Share2Icon,
  ShieldCheckIcon,
  TrashIcon,
} from "lucide-react";

import {
  saveSiteSettings,
  type AdminFormState,
} from "@/app/(admin)/admin/actions/content";
import {
  FormError,
  FormGroup,
  FormSection,
  TextField,
  type FormErrorLink,
} from "@/components/admin/FormBits";
import { Button } from "@/components/admin/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/admin/ui/card";
import SocialIcon from "@/components/offcanvus/SocialIcon";
import { cn } from "cn";
import { SOCIAL_PLATFORMS, socialLabel } from "@/lib/social";
import type {
  FooterLink,
  SiteSettings,
  SocialLink,
  SocialPlatform,
} from "@/types/site-content";

const initialState: AdminFormState = { status: "idle", message: "" };

type FooterValues = {
  footerTagline: string;
  footerEmail: string;
  footerPhone: string;
  footerBigText: string;
  footerBigTextHref: string;
  footerPoweredBy: string;
  footerCopyright: string;
};

const FIELD_TARGETS: Record<string, { label: string; targetId: string }> = {
  footerTagline: { label: "Footer tagline", targetId: "footer-tagline" },
  footerEmail: { label: "Email", targetId: "footer-email" },
  footerPhone: { label: "Phone", targetId: "footer-phone" },
  footerBigText: { label: "Big text", targetId: "footer-big-text" },
  footerBigTextHref: { label: "Big text link", targetId: "footer-big-text-href" },
  footerPoweredBy: { label: "Powered by line", targetId: "footer-powered-by" },
  footerCopyright: { label: "Copyright", targetId: "footer-copyright" },
  quickLinksText: { label: "Quick links", targetId: "quick-links" },
  legalLinksText: { label: "Legal links", targetId: "legal-links" },
  socialLinksText: { label: "Social profiles", targetId: "social-profiles" },
};

function footerValuesFrom(defaultValues: SiteSettings): FooterValues {
  return {
    footerTagline: defaultValues.footerTagline,
    footerEmail: defaultValues.footerEmail,
    footerPhone: defaultValues.footerPhone,
    footerBigText: defaultValues.footerBigText,
    footerBigTextHref: defaultValues.footerBigTextHref,
    footerPoweredBy: defaultValues.footerPoweredBy,
    footerCopyright: defaultValues.footerCopyright,
  };
}

function SocialBadge({ platform }: { platform: SocialPlatform }) {
  return (
    <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-muted text-muted-foreground [&_svg]:size-4">
      {platform === "website" ? (
        <Globe2Icon className="size-4" />
      ) : platform === "tiktok" ? (
        <Music2Icon className="size-4" />
      ) : (
        <SocialIcon platform={platform} />
      )}
    </span>
  );
}

function RowActions({
  index,
  total,
  label,
  onMove,
  onRemove,
}: {
  index: number;
  total: number;
  label: string;
  onMove: (index: number, direction: -1 | 1) => void;
  onRemove: (index: number) => void;
}) {
  return (
    <div className="flex items-center justify-start gap-0.5 sm:justify-end">
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        onClick={() => onMove(index, -1)}
        disabled={index === 0}
        aria-label={`Move ${label} ${index + 1} up`}
      >
        <ArrowUpIcon />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        onClick={() => onMove(index, 1)}
        disabled={index === total - 1}
        aria-label={`Move ${label} ${index + 1} down`}
      >
        <ArrowDownIcon />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        onClick={() => onRemove(index)}
        aria-label={`Remove ${label} ${index + 1}`}
      >
        <TrashIcon />
      </Button>
    </div>
  );
}

function LinkRows({
  idPrefix,
  links,
  onChange,
  onMove,
  onRemove,
  error,
}: {
  idPrefix: string;
  links: FooterLink[];
  onChange: (index: number, patch: Partial<FooterLink>) => void;
  onMove: (index: number, direction: -1 | 1) => void;
  onRemove: (index: number) => void;
  error?: string;
}) {
  return (
    <div className="grid gap-3">
      {error ? (
        <p className="text-xs font-medium text-destructive" role="alert">
          {error}
        </p>
      ) : null}

      {links.length === 0 ? (
        <p className="rounded-2xl border border-dashed p-6 text-sm text-muted-foreground">
          No links yet. This row stays hidden on the site.
        </p>
      ) : (
        links.map((link, index) => {
          const labelMissing = Boolean(link.href.trim()) && !link.label.trim();
          const hrefMissing = Boolean(link.label.trim()) && !link.href.trim();

          return (
            <div
              key={index}
              className="grid items-end gap-3 rounded-2xl border bg-background p-3 shadow-sm sm:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_auto]"
            >
              <TextField
                id={`${idPrefix}-label-${index}`}
                label="Label"
                value={link.label}
                onChange={(value) => onChange(index, { label: value })}
                error={labelMissing ? "Add a label" : undefined}
                maxLength={100}
                placeholder="About"
              />
              <TextField
                id={`${idPrefix}-href-${index}`}
                label="Link"
                value={link.href}
                onChange={(value) => onChange(index, { href: value })}
                error={hrefMissing ? "Add a link" : undefined}
                maxLength={300}
                placeholder="/about-us"
              />
              <RowActions
                index={index}
                total={links.length}
                label="link"
                onMove={onMove}
                onRemove={onRemove}
              />
            </div>
          );
        })
      )}
    </div>
  );
}

function SitePreview({
  values,
  quickLinks,
  legalLinks,
  socialLinks,
}: {
  values: FooterValues;
  quickLinks: FooterLink[];
  legalLinks: FooterLink[];
  socialLinks: SocialLink[];
}) {
  const currentYear = new Date().getFullYear();
  const visibleSocial = socialLinks.filter((social) => social.url.trim());

  return (
    <Card className="sticky top-36 gap-0 overflow-hidden py-0">
      <div className="bg-neutral-950 p-5 text-white">
        <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/40">
          Footer preview
        </p>
        <p className="mt-3 text-xs text-white/55">
          {values.footerTagline || "Footer tagline"}
        </p>
        <p className="mt-2 break-all text-base font-medium">
          {values.footerEmail || "email@example.com"}
        </p>
        <p className="text-base font-medium">
          {values.footerPhone || "+1 (000) 000-0000"}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {visibleSocial.length > 0 ? (
            visibleSocial.map((social) => (
              <span
                key={`${social.platform}-${social.url}`}
                className="rounded-full border border-white/15 px-2 py-1 text-[11px] text-white/70"
              >
                {socialLabel(social.platform)}
              </span>
            ))
          ) : (
            <span className="text-[11px] text-white/35">
              No social profiles yet
            </span>
          )}
        </div>

        <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 border-t border-white/10 pt-3 text-[11px] text-white/50">
          {quickLinks
            .filter((link) => link.label.trim())
            .slice(0, 5)
            .map((link) => (
              <span key={`${link.label}-${link.href}`}>{link.label}</span>
            ))}
        </div>

        {legalLinks.some((link) => link.label.trim()) ? (
          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-white/30">
            {legalLinks
              .filter((link) => link.label.trim())
              .map((link) => (
                <span key={`${link.label}-${link.href}`}>{link.label}</span>
              ))}
          </div>
        ) : null}

        {values.footerPoweredBy ? (
          <p className="mt-3 text-[10px] text-white/35">
            {values.footerPoweredBy}
          </p>
        ) : null}
        <p className="text-[10px] text-white/35">
          {values.footerCopyright
            ? values.footerCopyright.replace(
                /\{year\}/g,
                String(currentYear),
              )
            : ""}
        </p>
      </div>
    </Card>
  );
}

export default function SiteSettingsForm({
  defaultValues,
}: {
  defaultValues: SiteSettings;
}) {
  const [state, formAction, isPending] = useActionState(
    saveSiteSettings,
    initialState,
  );
  const [values, setValues] = useState<FooterValues>(() =>
    footerValuesFrom(defaultValues),
  );
  const [quickLinks, setQuickLinks] = useState<FooterLink[]>(() =>
    defaultValues.quickLinks.map((link) => ({ ...link })),
  );
  const [legalLinks, setLegalLinks] = useState<FooterLink[]>(() =>
    defaultValues.legalLinks.map((link) => ({ ...link })),
  );
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>(() =>
    defaultValues.socialLinks.map((link) => ({ ...link })),
  );
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    if (state.status === "error") {
      document
        .getElementById("form-errors")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [state.status]);

  useEffect(() => {
    if (!dirty || isPending) return;

    function warnBeforeLeaving(event: BeforeUnloadEvent) {
      event.preventDefault();
      event.returnValue = "";
    }

    window.addEventListener("beforeunload", warnBeforeLeaving);
    return () => window.removeEventListener("beforeunload", warnBeforeLeaving);
  }, [dirty, isPending]);

  const errorLinks = useMemo<FormErrorLink[]>(() => {
    return Object.entries(state.fieldErrors ?? {}).flatMap(
      ([key, messages]) => {
        const target = FIELD_TARGETS[key];
        const message = messages?.[0];
        return target && message ? [{ ...target, message }] : [];
      },
    );
  }, [state.fieldErrors]);

  const quickLinksPayload = quickLinks.filter(
    (link) => link.label.trim() || link.href.trim(),
  );
  const legalLinksPayload = legalLinks.filter(
    (link) => link.label.trim() || link.href.trim(),
  );
  const socialLinksPayload = socialLinks.filter((link) => link.url.trim());

  function setValue<K extends keyof FooterValues>(key: K, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  function updateLink(
    setLinks: Dispatch<SetStateAction<FooterLink[]>>,
  ) {
    return (index: number, patch: Partial<FooterLink>) => {
      setLinks((current) =>
        current.map((link, linkIndex) =>
          linkIndex === index ? { ...link, ...patch } : link,
        ),
      );
      setDirty(true);
    };
  }

  function moveLink(
    setLinks: Dispatch<SetStateAction<FooterLink[]>>,
  ) {
    return (index: number, direction: -1 | 1) => {
      setLinks((current) => {
        const target = index + direction;
        if (target < 0 || target >= current.length) return current;
        const next = [...current];
        [next[index], next[target]] = [next[target], next[index]];
        return next;
      });
      setDirty(true);
    };
  }

  function removeLink(
    setLinks: Dispatch<SetStateAction<FooterLink[]>>,
  ) {
    return (index: number) => {
      setLinks((current) =>
        current.filter((_, linkIndex) => linkIndex !== index),
      );
      setDirty(true);
    };
  }

  function updateSocial(index: number, patch: Partial<SocialLink>) {
    setSocialLinks((current) =>
      current.map((link, linkIndex) =>
        linkIndex === index ? { ...link, ...patch } : link,
      ),
    );
    setDirty(true);
  }

  function moveSocial(index: number, direction: -1 | 1) {
    setSocialLinks((current) => {
      const target = index + direction;
      if (target < 0 || target >= current.length) return current;
      const next = [...current];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
    setDirty(true);
  }

  function removeSocial(index: number) {
    setSocialLinks((current) =>
      current.filter((_, linkIndex) => linkIndex !== index),
    );
    setDirty(true);
  }

  function discardChanges() {
    setValues(footerValuesFrom(defaultValues));
    setQuickLinks(defaultValues.quickLinks.map((link) => ({ ...link })));
    setLegalLinks(defaultValues.legalLinks.map((link) => ({ ...link })));
    setSocialLinks(defaultValues.socialLinks.map((link) => ({ ...link })));
    setDirty(false);
  }

  return (
    <>
      {state.status === "error" ? (
        <FormError message={state.message} links={errorLinks} />
      ) : null}

      <form
        action={formAction}
        id="site-settings-form"
        className="grid gap-0"
        onChange={() => setDirty(true)}
      >
        <input
          type="hidden"
          name="quickLinksText"
          value={JSON.stringify(quickLinksPayload)}
        />
        <input
          type="hidden"
          name="legalLinksText"
          value={JSON.stringify(legalLinksPayload)}
        />
        <input
          type="hidden"
          name="socialLinksText"
          value={JSON.stringify(socialLinksPayload)}
        />

        <div className="sticky top-[3.75rem] z-30 mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-background/95 p-3 shadow-lg shadow-black/5 backdrop-blur supports-[backdrop-filter]:bg-background/80">
          <p
            className="flex items-center gap-2 text-xs text-muted-foreground"
            aria-live="polite"
          >
            <span
              className={cn(
                "size-2 rounded-full",
                dirty ? "bg-amber-500" : "bg-emerald-500",
              )}
            />
            {dirty ? "You have unsaved changes" : "Everything is saved"}
          </p>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={discardChanges}
              disabled={!dirty || isPending}
            >
              <RotateCcwIcon />
              Reset
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? (
                <LoaderCircleIcon className="animate-spin" />
              ) : (
                <SaveIcon />
              )}
              {isPending ? "Saving..." : "Save footer & social"}
            </Button>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
          <div className="grid content-start gap-6">
            <FormSection
              id="footer-copy"
              icon={<Share2Icon />}
              title="Footer contact & copy"
              description="The details visitors use to reach you, plus the small print at the bottom."
            >
              <div className="grid gap-5">
                <div className="grid gap-4 md:grid-cols-2">
                  <TextField
                    id="footer-tagline"
                    name="footerTagline"
                    label="Footer tagline"
                    value={values.footerTagline}
                    onChange={(value) => setValue("footerTagline", value)}
                    error={state.fieldErrors?.footerTagline?.[0]}
                    hint="Shown above the email address. Leave empty to hide."
                    maxLength={200}
                  />
                  <TextField
                    id="footer-email"
                    name="footerEmail"
                    label="Email"
                    type="email"
                    value={values.footerEmail}
                    onChange={(value) => setValue("footerEmail", value)}
                    error={state.fieldErrors?.footerEmail?.[0]}
                    hint="Leave empty to hide the email row."
                    maxLength={200}
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <TextField
                    id="footer-phone"
                    name="footerPhone"
                    label="Phone"
                    value={values.footerPhone}
                    onChange={(value) => setValue("footerPhone", value)}
                    error={state.fieldErrors?.footerPhone?.[0]}
                    hint="Leave empty to hide the phone row."
                    maxLength={60}
                  />
                  <FormGroup
                    title="Big footer text"
                    description="The oversized link above the copyright."
                  >
                    <div className="grid gap-3 sm:grid-cols-2">
                      <TextField
                        id="footer-big-text"
                        name="footerBigText"
                        label="Text"
                        value={values.footerBigText}
                        onChange={(value) =>
                          setValue("footerBigText", value)
                        }
                        error={state.fieldErrors?.footerBigText?.[0]}
                        maxLength={100}
                      />
                      <TextField
                        id="footer-big-text-href"
                        name="footerBigTextHref"
                        label="Link"
                        value={values.footerBigTextHref}
                        onChange={(value) =>
                          setValue("footerBigTextHref", value)
                        }
                        error={state.fieldErrors?.footerBigTextHref?.[0]}
                        maxLength={300}
                        placeholder="/contact"
                      />
                    </div>
                  </FormGroup>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <TextField
                    id="footer-powered-by"
                    name="footerPoweredBy"
                    label="Powered by line"
                    value={values.footerPoweredBy}
                    onChange={(value) => setValue("footerPoweredBy", value)}
                    error={state.fieldErrors?.footerPoweredBy?.[0]}
                    hint="Leave empty to hide this line."
                    maxLength={200}
                  />
                  <TextField
                    id="footer-copyright"
                    name="footerCopyright"
                    label="Copyright"
                    value={values.footerCopyright}
                    onChange={(value) => setValue("footerCopyright", value)}
                    error={state.fieldErrors?.footerCopyright?.[0]}
                    hint="Use {year} to insert the current year automatically."
                    maxLength={300}
                  />
                </div>
              </div>
            </FormSection>

            <FormSection
              id="quick-links"
              icon={<LinkIcon />}
              title="Quick links"
              description="The main navigation links shown in the footer."
              action={
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setQuickLinks((current) => [
                      ...current,
                      { label: "", href: "" },
                    ]);
                    setDirty(true);
                  }}
                >
                  <PlusIcon />
                  Add link
                </Button>
              }
            >
              <LinkRows
                idPrefix="quick-link"
                links={quickLinks}
                onChange={updateLink(setQuickLinks)}
                onMove={moveLink(setQuickLinks)}
                onRemove={removeLink(setQuickLinks)}
                error={state.fieldErrors?.quickLinksText?.[0]}
              />
            </FormSection>

            <FormSection
              id="legal-links"
              icon={<ShieldCheckIcon />}
              title="Legal links"
              description="Policy links shown under the copyright."
              action={
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setLegalLinks((current) => [
                      ...current,
                      { label: "", href: "" },
                    ]);
                    setDirty(true);
                  }}
                >
                  <PlusIcon />
                  Add link
                </Button>
              }
            >
              <LinkRows
                idPrefix="legal-link"
                links={legalLinks}
                onChange={updateLink(setLegalLinks)}
                onMove={moveLink(setLegalLinks)}
                onRemove={removeLink(setLegalLinks)}
                error={state.fieldErrors?.legalLinksText?.[0]}
              />
            </FormSection>

            <FormSection
              id="social-profiles"
              icon={<Share2Icon />}
              title="Social profiles"
              description="Shown in the footer, home hero, and off-canvas menus."
              action={
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSocialLinks((current) => [
                      ...current,
                      { platform: "instagram", url: "" },
                    ]);
                    setDirty(true);
                  }}
                >
                  <PlusIcon />
                  Add profile
                </Button>
              }
            >
              <div className="grid gap-3">
                {state.fieldErrors?.socialLinksText?.[0] ? (
                  <p className="text-xs font-medium text-destructive" role="alert">
                    {state.fieldErrors.socialLinksText[0]}
                  </p>
                ) : null}

                {socialLinks.length === 0 ? (
                  <p className="rounded-2xl border border-dashed p-6 text-sm text-muted-foreground">
                    No social profiles yet. The footer social row and hero
                    social links stay hidden until you add one.
                  </p>
                ) : (
                  socialLinks.map((social, index) => {
                    const urlError =
                      social.url.trim() &&
                      !/^https?:\/\//i.test(social.url.trim())
                        ? "Start with https://"
                        : undefined;

                    return (
                      <div
                        key={index}
                        className="grid items-end gap-3 rounded-2xl border bg-background p-3 shadow-sm sm:grid-cols-[auto_170px_minmax(0,1fr)_auto]"
                      >
                        <div className="pb-1">
                          <SocialBadge platform={social.platform} />
                        </div>
                        <div className="grid gap-2">
                          <label
                            htmlFor={`social-platform-${index}`}
                            className="text-sm font-medium"
                          >
                            Platform
                          </label>
                          <div className="relative">
                            <select
                              id={`social-platform-${index}`}
                              className="h-8 w-full appearance-none rounded-2xl border border-transparent bg-input/50 px-2.5 pr-8 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
                              value={social.platform}
                              onChange={(event) =>
                                updateSocial(index, {
                                  platform: event.target
                                    .value as SocialPlatform,
                                })
                              }
                            >
                              {SOCIAL_PLATFORMS.map((platform) => (
                                <option key={platform} value={platform}>
                                  {socialLabel(platform)}
                                </option>
                              ))}
                            </select>
                            <ChevronDownIcon className="pointer-events-none absolute right-2 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
                          </div>
                        </div>
                        <TextField
                          id={`social-url-${index}`}
                          label="URL"
                          value={social.url}
                          onChange={(value) =>
                            updateSocial(index, { url: value })
                          }
                          error={urlError}
                          maxLength={300}
                          placeholder="https://instagram.com/yourbrand"
                        />
                        <RowActions
                          index={index}
                          total={socialLinks.length}
                          label="profile"
                          onMove={moveSocial}
                          onRemove={removeSocial}
                        />
                      </div>
                    );
                  })
                )}

                {socialLinksPayload.length > 0 ? (
                  <div className="flex items-center gap-2 rounded-2xl bg-muted/40 px-4 py-3 text-xs text-muted-foreground">
                    <Share2Icon className="size-4" />
                    Profiles open in a new tab on the public site.
                  </div>
                ) : null}
              </div>
            </FormSection>
          </div>

          <aside className="hidden content-start gap-4 xl:grid">
            <SitePreview
              values={values}
              quickLinks={quickLinksPayload}
              legalLinks={legalLinksPayload}
              socialLinks={socialLinksPayload}
            />
            <Card className="gap-3 py-4">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-sm">
                  <LightbulbIcon className="size-4 text-amber-500" />
                  Quick tips
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-2 text-xs text-muted-foreground">
                <p>Use the arrows to reorder links and social profiles.</p>
                <p>Empty rows are ignored when you save.</p>
                <p>Leave contact fields empty to hide them from the footer.</p>
              </CardContent>
            </Card>
          </aside>
        </div>
      </form>
    </>
  );
}
