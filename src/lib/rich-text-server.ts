import sanitizeHtml from "sanitize-html";

import {
  isRichTextHtml,
  plainTextToRichText,
  richTextIsEmpty,
} from "@/lib/rich-text";

const allowedTags = [
  "p",
  "br",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "s",
  "strike",
  "h2",
  "h3",
  "h4",
  "ul",
  "ol",
  "li",
  "blockquote",
  "code",
  "pre",
  "a",
  "hr",
];

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(value, {
    allowedTags,
    allowedAttributes: {
      a: ["href", "target", "rel"],
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    transformTags: {
      a: (_tagName, attribs) => ({
        tagName: "a",
        attribs: {
          ...(attribs.href ? { href: attribs.href } : {}),
          target: "_blank",
          rel: "noopener noreferrer",
        },
      }),
    },
  }).trim();
}

export function normalizeRichTextForStorage(value: string): string {
  if (!value || richTextIsEmpty(value)) return "";

  const html = isRichTextHtml(value) ? value : plainTextToRichText(value);
  const sanitized = sanitizeRichText(html);
  return richTextIsEmpty(sanitized) ? "" : sanitized;
}

export function renderRichTextHtml(value: string): string {
  return normalizeRichTextForStorage(value);
}
