const HTML_TAG_PATTERN = /<\/?[a-z][^>]*>/i;

export function isRichTextHtml(value: string): boolean {
  return HTML_TAG_PATTERN.test(value);
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function plainTextToRichText(value: string): string {
  const normalized = value.replace(/\r\n?/g, "\n").trim();
  if (!normalized) return "";

  return normalized
    .split(/\n{2,}/)
    .map((paragraph) => `<p>${escapeHtml(paragraph).replace(/\n/g, "<br />")}</p>`)
    .join("");
}

/**
 * Converts a stored summary to HTML the Tiptap editor can load. Existing rows
 * saved before the rich text editor contain plain text.
 */
export function toRichTextHtml(value: string): string {
  if (!value.trim()) return "";
  return isRichTextHtml(value) ? value : plainTextToRichText(value);
}

export function richTextToPlainText(value: string): string {
  if (!value) return "";

  const withoutTags = value
    .replace(/<\s*br\s*\/?>/gi, " ")
    .replace(/<\/(p|div|h[1-6]|li|blockquote|pre)>/gi, " ")
    .replace(/<[^>]*>/g, " ");

  return withoutTags
    .replace(/&nbsp;/gi, " ")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#0*39;|&#x0*27;/gi, "'")
    .replace(/&amp;/gi, "&")
    .replace(/&#x([0-9a-f]+);/gi, (_, code: string) =>
      String.fromCodePoint(Number.parseInt(code, 16)),
    )
    .replace(/&#(\d+);/g, (_, code: string) =>
      String.fromCodePoint(Number.parseInt(code, 10)),
    )
    .replace(/\s+/g, " ")
    .trim();
}

export function richTextIsEmpty(value: string): boolean {
  return richTextToPlainText(value).length === 0;
}
