import { describe, expect, it } from "vitest";
import { parseServiceBody, hasStructuredBody } from "@/lib/service-body";
import { SERVICES, getServiceBySlug } from "@/data/services";

describe("parseServiceBody", () => {
  it("keeps plain paragraphs as paragraphs", () => {
    expect(parseServiceBody(["One.", "Two with [a link](/fleet)."])).toEqual([
      { type: "paragraph", text: "One." },
      { type: "paragraph", text: "Two with [a link](/fleet)." },
    ]);
    expect(hasStructuredBody(["One.", "Two."])).toBe(false);
  });

  it("parses headings, lists and image slots", () => {
    expect(
      parseServiceBody([
        "## Big",
        "### Small",
        "- a\n- **b:** c",
        "![Alt text](placeholder)",
        "![Real](/uploads/x.webp)",
        "- not a list\nbecause this line is prose",
      ])
    ).toEqual([
      { type: "heading", level: 2, text: "Big" },
      { type: "heading", level: 3, text: "Small" },
      { type: "list", items: ["a", "**b:** c"] },
      { type: "image", alt: "Alt text", src: null },
      { type: "image", alt: "Real", src: "/uploads/x.webp" },
      { type: "paragraph", text: "- not a list\nbecause this line is prose" },
    ]);
  });
});

describe("agency service pages", () => {
  const slugs = ["staff-transportation", "luxury-limousine-dubai", "private-transportation"];

  it("are present with unique slugs", () => {
    const all = SERVICES.map((s) => s.slug);
    expect(new Set(all).size).toBe(all.length);
    for (const slug of slugs) expect(all).toContain(slug);
  });

  it("carry meta, H1 and English-only locale coverage", () => {
    for (const slug of slugs) {
      const service = getServiceBySlug(slug, "en")!;
      expect(service.seo?.title).toContain("Apex");
      expect(service.seo?.description.length).toBeLessThanOrEqual(158);
      expect(service.seo?.h1).toBeTruthy();
      expect(service.availableLocales).toEqual(["en"]);
      expect(service.faqs.length).toBeGreaterThan(0);
      // Other locales fall back to the English copy rather than rendering empty.
      expect(getServiceBySlug(slug, "ar")!.name).toBe(service.name);
    }
  });

  it("only link to pages that exist", () => {
    const serviceSlugs = new Set(SERVICES.map((s) => s.slug));
    for (const slug of slugs) {
      const text = getServiceBySlug(slug, "en")!.longDescription.join("\n");
      for (const [, href] of text.matchAll(/\]\((\/[^)]*)\)/g)) {
        const [, section, target] = href.split("/");
        if (section === "services") expect(serviceSlugs, href).toContain(target);
        expect(["services", "fleet", "locations"], href).toContain(section);
      }
    }
  });
});

describe("existing services are unchanged", () => {
  it("still report all locales", () => {
    expect(getServiceBySlug("airport-transfers", "en")!.availableLocales).toBeUndefined();
    expect(getServiceBySlug("airport-transfers", "en")!.seo).toBeUndefined();
  });
});
