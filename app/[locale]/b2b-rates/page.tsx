import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Car, Users, Briefcase, Plane, MessageCircle } from "lucide-react";
import type { Locale } from "@/i18n/routing";
import Container from "@/components/shared/Container";
import Section from "@/components/shared/Section";
import TrackedCta from "@/components/shared/TrackedCta";
import Ltr from "@/components/shared/Ltr";
import { buildMetadata } from "@/lib/seo";
import { SITE, getWhatsAppLink } from "@/lib/constants";
import { formatAedPrice } from "@/lib/format";
import { getAllVehicles } from "@/lib/public/cms-content";
import { getSiteContact } from "@/lib/public/site-contact";
import { B2B_CATEGORY_ORDER, B2B_DISCOUNT_PERCENT, b2bAirportRate } from "@/lib/b2b";
import type { PlainFleetVehicle } from "@/data/fleet";

/**
 * Private partner rate card — shared by link (WhatsApp / email) with travel
 * agencies, hotels and corporate accounts. English only, deliberately kept
 * out of the sitemap and marked noindex so retail visitors and search engines
 * don't find the trade rates. The Open Graph tags are still emitted, which is
 * what gives the link a proper title, description and image preview in
 * WhatsApp, Telegram, LinkedIn and email clients.
 *
 * Prices come from the same CMS-first fleet read as the public /fleet pages,
 * so an admin rate change updates this page too (within the revalidate window).
 */
export const revalidate = 3600;

const PATH = "/b2b-rates";
const OG_IMAGE = {
  url: `${SITE.url}/images/b2b/b2b-rates-og.jpg`,
  width: 1200,
  height: 630,
  alt: "Apex Limo & Chauffeur Dubai — B2B partner airport transfer rates",
};

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const title = "B2B Partner Rates — Airport Transfers Dubai";
  const description =
    "Exclusive B2B airport transfer rates for travel agencies and corporate partners: 10% off Sedan, SUV and Ultra-Luxury, 20% off Van.";

  const base = buildMetadata({
    locale: locale as Locale,
    title,
    description,
    path: PATH,
    images: [OG_IMAGE.url],
    // Partner-only page: shareable by link, never indexed.
    robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
    // English-only — advertise no translations.
    alternateLocales: ["en"],
  });

  return {
    ...base,
    openGraph: { ...base.openGraph, images: [OG_IMAGE] },
  };
}

function groupByCategory(vehicles: PlainFleetVehicle[]) {
  return B2B_CATEGORY_ORDER.map((category) => ({
    category,
    discount: B2B_DISCOUNT_PERCENT[category],
    vehicles: vehicles.filter((v) => v.category === category),
  })).filter((group) => group.vehicles.length > 0);
}

export default async function B2BRatesPage({ params }: PageProps) {
  const { locale } = await params;
  // English-only page — other locales don't exist for it.
  if (locale !== "en") notFound();
  setRequestLocale(locale as Locale);

  const [vehicles, contact] = await Promise.all([getAllVehicles("en"), getSiteContact()]);
  const groups = groupByCategory(vehicles);
  const whatsappHref = getWhatsAppLink(
    "Hello Apex Limo, I'm a partner reviewing your B2B airport transfer rates and would like to discuss a special price.",
    contact.whatsapp
  );

  return (
    <>
      {/* Hero */}
      <Section tone="obsidian" separator={false} className="pt-32 sm:pt-40">
        <Container className="max-w-5xl text-center">
          <span className="label-eyebrow text-gold">B2B Partner Rates</span>
          <h1 className="mt-4 font-display text-4xl text-white sm:text-6xl">
            Airport Transfer Rates for Our Partners
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            Chauffeur-driven airport transfers across the {SITE.shortName} fleet at exclusive trade
            prices. Rates below are per vehicle, one way.
          </p>

          <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {B2B_CATEGORY_ORDER.map((category) => (
              <li
                key={category}
                className="rounded-xl border border-gold/30 bg-white/5 px-4 py-5"
              >
                <p className="font-display text-3xl text-gold">
                  <Ltr>{B2B_DISCOUNT_PERCENT[category]}%</Ltr>
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-white/70">
                  off {category}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Rate cards */}
      {groups.map(({ category, discount, vehicles: items }) => (
        <Section key={category} tone="ivory" padding="sm">
          <Container>
            <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="font-display text-3xl text-obsidian sm:text-4xl">{category}</h2>
              <span className="inline-flex items-center rounded-full bg-gold px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wide text-obsidian">
                <Ltr>{discount}%</Ltr>&nbsp;B2B discount
              </span>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((vehicle) => {
                const cover = vehicle.images?.[0];
                const standard = vehicle.rates.airport;
                const priced = standard > 0;
                const b2b = priced ? b2bAirportRate(standard, vehicle.category) : 0;
                return (
                  <article
                    key={vehicle.slug}
                    className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_8px_30px_-12px_rgba(0,0,0,0.25)]"
                  >
                    <div className="relative aspect-[3/2] w-full overflow-hidden bg-gradient-to-br from-neutral-800 via-neutral-900 to-neutral-800">
                      {cover ? (
                        <Image
                          src={cover.src}
                          alt={cover.alt}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <Car className="h-12 w-12 text-white/30" strokeWidth={1} aria-hidden="true" />
                        </div>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-deep">
                        {vehicle.brand}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-bold uppercase leading-tight text-obsidian">
                        {vehicle.model}
                      </h3>

                      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs font-medium uppercase tracking-wide text-graphite">
                        <span className="flex items-center gap-1.5">
                          <Users className="h-4 w-4 text-gold-deep" strokeWidth={1.5} aria-hidden="true" />
                          {vehicle.passengers} passengers
                        </span>
                        {vehicle.luggage != null ? (
                          <span className="flex items-center gap-1.5">
                            <Briefcase className="h-4 w-4 text-gold-deep" strokeWidth={1.5} aria-hidden="true" />
                            {vehicle.luggage} luggage
                          </span>
                        ) : null}
                      </div>

                      <div className="mt-auto pt-5">
                        <div className="rounded-xl border border-gold/20 bg-linen/60 px-5 py-4">
                          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-graphite">
                            <Plane className="h-4 w-4 text-gold-deep" strokeWidth={1.5} aria-hidden="true" />
                            Airport transfer · one way
                          </p>
                          {priced ? (
                            <p className="mt-2 flex flex-wrap items-baseline gap-x-3">
                              <span className="font-display text-3xl font-bold text-obsidian">
                                <Ltr>{formatAedPrice(b2b)}</Ltr>
                              </span>
                              <span className="text-sm text-graphite line-through">
                                <Ltr>{formatAedPrice(standard)}</Ltr>
                              </span>
                            </p>
                          ) : (
                            <p className="mt-2 font-display text-xl font-bold text-obsidian">Price on request</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </Container>
        </Section>
      ))}

      {/* Special price / contact */}
      <Section tone="obsidian">
        <Container className="max-w-3xl text-center">
          <h2 className="font-display text-3xl text-white sm:text-4xl">
            Need a special price? Let&rsquo;s talk.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/75">
            If you have a rate in mind that works for your business or your volume, share it with us
            and we will be happy to discuss it.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <TrackedCta
              href={whatsappHref}
              channel="whatsapp"
              placement="b2b_rates"
              item="b2b-rates"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-obsidian transition-colors hover:bg-gold-deep"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Discuss on WhatsApp
            </TrackedCta>
            <TrackedCta
              href={`tel:${contact.phone}`}
              channel="phone"
              placement="b2b_rates"
              item="b2b-rates"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/50 px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-gold transition-colors hover:bg-gold/10"
            >
              <Ltr>{contact.phoneDisplay}</Ltr>
            </TrackedCta>
          </div>
          <p className="mt-10 text-xs leading-relaxed text-white/50">
            B2B discounts apply to airport transfers only and are shown against our standard published
            rate per vehicle, one way. Rates are confidential to our partners.
          </p>
        </Container>
      </Section>
    </>
  );
}
