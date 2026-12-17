import RichParagraph from "@/components/services/RichParagraph";
import type { ServiceBodyBlock } from "@/lib/service-body";

/**
 * Renders a service's structured long-form copy (see lib/service-body.ts).
 * Heading, paragraph and list styles match BlogArticleContent so long-form
 * copy looks the same across the site.
 */
export default function ServiceBody({ blocks }: { blocks: ServiceBodyBlock[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((block, index) => {
        if (block.type === "heading") {
          const Tag = block.level === 2 ? "h2" : "h3";
          return (
            <Tag
              key={index}
              className={
                block.level === 2
                  ? "pt-4 font-display text-2xl text-obsidian sm:text-3xl"
                  : "pt-2 font-display text-xl text-obsidian sm:text-2xl"
              }
            >
              {block.text}
            </Tag>
          );
        }

        if (block.type === "image") {
          // An empty slot (`placeholder`) stays invisible on the public site
          // until an editor pastes the uploaded image's URL into it.
          if (!block.src) return null;
          return (
            // eslint-disable-next-line @next/next/no-img-element -- CMS media URLs of unknown size
            <img
              key={index}
              src={block.src}
              alt={block.alt}
              loading="lazy"
              decoding="async"
              className="h-auto w-full rounded-lg"
            />
          );
        }

        if (block.type === "list") {
          return (
            <ul key={index} className="space-y-2.5">
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-deep" aria-hidden="true" />
                  <RichParagraph text={item} className="text-sm leading-relaxed text-graphite sm:text-base" />
                </li>
              ))}
            </ul>
          );
        }

        return <RichParagraph key={index} text={block.text} />;
      })}
    </div>
  );
}
