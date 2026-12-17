/**
 * Parses a service's `longDescription` entries into typed blocks.
 *
 * Each entry is one paragraph as edited in admin → Services (blank-line
 * separated). Plain prose keeps rendering exactly as before; these markers
 * let one entry be something else:
 *
 *   "## Heading"            → <h2>
 *   "### Heading"           → <h3>
 *   "- item\n- item"        → bulleted list (every line starts with "- ")
 *   "![alt text](url)"      → image; the url `placeholder` (or empty) is a
 *                             slot waiting for an upload and renders nothing
 *
 * Inline `[label](href)` links and `**bold**` work inside paragraphs and list
 * items (components/services/RichParagraph.tsx).
 */
export type ServiceBodyBlock =
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "image"; alt: string; src: string | null };

const IMAGE = /^!\[([^\]]*)\]\(([^)]*)\)$/;

export function isImagePlaceholder(src: string): boolean {
  const value = src.trim();
  return value === "" || value.toLowerCase() === "placeholder";
}

export function parseServiceBody(entries: readonly string[]): ServiceBodyBlock[] {
  const blocks: ServiceBodyBlock[] = [];
  for (const raw of entries) {
    const text = raw.trim();
    if (!text) continue;

    if (text.startsWith("### ")) {
      blocks.push({ type: "heading", level: 3, text: text.slice(4).trim() });
      continue;
    }
    if (text.startsWith("## ")) {
      blocks.push({ type: "heading", level: 2, text: text.slice(3).trim() });
      continue;
    }

    const image = text.match(IMAGE);
    if (image) {
      const src = image[2].trim();
      blocks.push({ type: "image", alt: image[1].trim(), src: isImagePlaceholder(src) ? null : src });
      continue;
    }

    const lines = text.split("\n").map((line) => line.trim()).filter(Boolean);
    if (lines.length > 0 && lines.every((line) => line.startsWith("- "))) {
      blocks.push({ type: "list", items: lines.map((line) => line.slice(2).trim()) });
      continue;
    }

    blocks.push({ type: "paragraph", text });
  }
  return blocks;
}

/** True when any entry uses a heading, list or image marker. */
export function hasStructuredBody(entries: readonly string[]): boolean {
  return parseServiceBody(entries).some((block) => block.type !== "paragraph");
}
