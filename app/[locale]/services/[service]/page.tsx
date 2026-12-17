import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { notFound } from "next/navigation";
import {
  Plane,
  Briefcase,
  Crown,
  ShieldCheck,
  PartyPopper,
  Heart,
  Users,
  Building2,
  Gem,
  Car,
  TrendingUp,
  Check,
  Star,
  ArrowLeft,
  type LucideIcon,
} from "lucide-react";
import Container from "@/components/shared/Container";
import Section from "@/components/shared/Section";
import SectionHeading from "@/components/shared/SectionHeading";
import CTAButton from "@/components/shared/CTAButton";
import Reveal from "@/components/shared/Reveal";
import BookingCTA from "@/components/home/BookingCTA";
import FleetCarousel from "@/components/home/FleetCarousel";
import BrandsShowcase from "@/components/home/BrandsShowcase";
import RichParagraph from "@/components/services/RichParagraph";
import ServiceBody from "@/components/services/ServiceBody";
import { parseServiceBody } from "@/lib/service-body";
import ServiceRatingSection from "@/components/services/ServiceRatingSection";
import OtherServicesGrid from "@/components/services/OtherServicesGrid";
import CoverageBlock from "@/components/shared/CoverageBlock";
import ServiceFaqSection from "@/components/services/ServiceFaqSection";
import DirectionalIcon from "@/components/shared/DirectionalIcon";
import { setRequestLocale, getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { buildMetadata, faqJsonLd, organizationId, breadcrumbJsonLd, localizedPath, SERVICE_AREA_ADDRESS } from "@/lib/seo";
import { headingOverride } from "@/lib/public/seo-fields";
import { SITE, getWhatsAppLink } from "@/lib/constants";
import { getAllServices, getServiceBySlug, getAllVehicles } from "@/lib/public/cms-content";
import { getSiteContact, type SiteContact } from "@/lib/public/site-contact";
import { SERVICES, type PlainService } from "@/data/services";
import { vehiclesForService } from "@/lib/cross-links";
import JsonLd from "@/components/shared/JsonLd";

interface PageProps {
  params: Promise<{ locale: string; service: string }>;
}

// See app/[locale]/services/page.tsx for the revalidation strategy note.
export const revalidate = 86400;

const ICONS: Record<string, LucideIcon> = {
  "airport-transfers": Plane,
  "corporate-chauffeur": Briefcase,
  "luxury-chauffeur": Crown,
  "vip-transportation": ShieldCheck,
  "event-transportation": PartyPopper,
  "wedding-chauffeur": Heart,
  "staff-transportation": Building2,
  "luxury-limousine-dubai": Gem,
  "private-transportation": Car,
};

/** Icon shown next to each service's contextual rating metric — keyed by
 *  slug (not the translatable label) so the lookup stays correct once
 *  ratingMetric.label is localized. */
const METRIC_ICONS: Record<string, LucideIcon> = {
  "airport-transfers": Plane,
  "corporate-chauffeur": Briefcase,
  "luxury-chauffeur": Users,
  "vip-transportation": ShieldCheck,
  "event-transportation": TrendingUp,
  "wedding-chauffeur": Users,
  "staff-transportation": Users,
  "luxury-limousine-dubai": Gem,
  "private-transportation": Car,
};

export async function generateStaticParams() {
  return SERVICES.map((service) => ({ service: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, service: slug } = await params;
  const service = await getServiceBySlug(slug, locale as Locale);
  const t = await getTranslations({ locale, namespace: "metadata.service" });

  if (!service) {
    return buildMetadata({
      locale: locale as Locale,
      title: t("notFoundTitle"),
      description: t("notFoundDescription"),
      path: `/services/${slug}`,
      robots: { index: false, follow: false },
    });
  }

  return buildMetadata({
    locale: locale as Locale,
    title: t("titleTemplate", { name: service.name }),
    description: t("descriptionTemplate", { shortDescription: service.shortDescription }),
    path: `/services/${service.slug}`,
    // Admin SEO Manager overrides (title/description/canonical/OG/noindex).
    seo: service.seo,
    // Only advertise locales this service is genuinely translated into.
    alternateLocales: service.availableLocales,
  });
}

/** Service + FAQPage JSON-LD for this specific service. */
function serviceJsonLd(service: PlainService, locale: Locale, contact: SiteContact) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.shortDescription,
    url: `${SITE.url}${localizedPath(locale, `/services/${service.slug}`)}`,
    serviceType: service.name,
    provider: {
      "@type": "LocalBusiness",
      "additionalType": "https://schema.org/LimousineService",
      "@id": organizationId(locale),
      name: SITE.name,
      address: SERVICE_AREA_ADDRESS,
      url: SITE.url,
      telephone: contact.phone,
    },
    areaServed: {
      "@type": "City",
      name: "Dubai",
    },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { locale, service: slug } = await params;
  setRequestLocale(locale as Locale);
  const service = await getServiceBySlug(slug, locale as Locale);

  if (!service) {
    notFound();
  }

  const t = await getTranslations("services");
  const tNav = await getTranslations("common.nav");
  // Section headings an editor set for this service (admin → Services → SEO).
  const hd = (slot: string, fallback: string) => headingOverride(service.seo, slot, fallback, { name: service.name });
  const Icon = ICONS[service.slug] ?? Crown;
  const MetricIcon = METRIC_ICONS[service.slug] ?? Users;
  const otherServices = (await getAllServices(locale as Locale))
    .filter((s) => s.slug !== service.slug)
    .slice(0, 3);
  const whatsappMessage = t("detail.whatsappMessage", { name: service.name });
  const bodyBlocks = parseServiceBody(service.longDescription);
  const contact = await getSiteContact();

  // Up to 3 related vehicles (previously only the first match rendered) —
  // stronger internal linking without turning this into a full grid.
  // Read from the CMS, not data/fleet.ts, so a renamed or unpublished
  // vehicle is never linked and CMS-only vehicles can be.
  const publishedVehicles = await getAllVehicles(locale as Locale);
  const relatedVehicles = vehiclesForService(service.slug)
    .map((slug) => publishedVehicles.find((v) => v.slug === slug))
    .filter((v): v is (typeof publishedVehicles)[number] => Boolean(v))
    .slice(0, 3);

  return (
    <div>
      <JsonLd data={serviceJsonLd(service, locale as Locale, contact)} />
      {service.faqs.length > 0 ? <JsonLd data={faqJsonLd(service.faqs, locale as Locale)} /> : null}
      <JsonLd data={breadcrumbJsonLd(
              [
                { name: tNav("services"), path: "/services" },
                { name: service.name, path: `/services/${service.slug}` },
              ],
              locale as Locale,
              tNav("home")
            )} />

      {/* Hero zone — a service with a heroDesktopImage and/or heroMobileImage
          swaps in those images via <picture> (same pattern as the homepage
          Hero and the location pages), falling back to service.image for
          whichever breakpoint has no override. A service with neither keeps
          the original single-image behavior, sharing the /services listing
          card image so both stay in sync automatically. */}
      <section className="relative isolate overflow-hidden bg-obsidian py-16 sm:py-20">
        <div className="absolute inset-0">
          {service.heroDesktopImage || service.heroMobileImage ? (
            <picture>
              <source
                media="(max-width: 767px)"
                srcSet={(service.heroMobileImage ?? service.heroDesktopImage ?? service.image).src}
              />
              <img
                src={(service.heroDesktopImage ?? service.image).src}
                alt={(service.heroDesktopImage ?? service.image).alt}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </picture>
          ) : (
            <Image
              src={service.image.src}
              alt={service.image.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          )}
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-obsidian/30"
        />

        <Container className="relative z-10">
          <Link
            href="/services"
            className="inline-flex animate-fade-in items-center gap-2 text-xs uppercase tracking-wide text-smoke transition-colors hover:text-gold"
          >
            <DirectionalIcon icon={ArrowLeft} className="h-3.5 w-3.5" strokeWidth={2} />
            {t("detail.backToServices")}
          </Link>

          <div className="mt-8 max-w-3xl">
            <Icon className="h-9 w-9 animate-fade-in text-gold [animation-delay:100ms]" strokeWidth={1.5} />
            <span className="mt-5 block animate-fade-in label-eyebrow [animation-delay:150ms]">{service.tagline}</span>
            <h1 className="mt-4 animate-slide-in-left font-display text-3xl text-heading [animation-delay:150ms] sm:text-5xl">
              {service.seo?.h1 ||
                (t.has(`detail.h1.${service.slug}`) ? t(`detail.h1.${service.slug}`) : t("detail.titleSuffix", { name: service.name }))}
            </h1>
            <p className="mt-5 animate-fade-in text-sm leading-relaxed text-smoke [animation-delay:300ms] sm:text-base">
              {service.heroSubtitle}
            </p>

            <div className="mt-8 flex animate-fade-in flex-col gap-3 [animation-delay:450ms] sm:flex-row sm:flex-wrap">
              <CTAButton href={`/booking?service=${service.slug}`}>{t("detail.bookNow")}</CTAButton>
              <CTAButton href={`/quote?service=${service.slug}`} variant="outline">
                {t("detail.getQuote")}
              </CTAButton>
              <CTAButton href={getWhatsAppLink(whatsappMessage, contact.whatsapp)} variant="outline" external>
                {t("detail.whatsappUs")}
              </CTAButton>
            </div>

            {relatedVehicles.length > 0 ? (
              <p className="mt-6 text-sm text-smoke">
                {t("detail.popularChoicePrefix")}{" "}
                {relatedVehicles.map((vehicle, index) => (
                  <span key={vehicle.slug}>
                    <Link
                      href={`/fleet/${vehicle.slug}`}
                      className="text-gold underline underline-offset-4 transition-colors hover:text-gold-deep"
                    >
                      {vehicle.name}
                    </Link>
                    {index < relatedVehicles.length - 1 ? (
                      index === relatedVehicles.length - 2 ? ` ${t("detail.relatedVehiclesAnd")} ` : ", "
                    ) : ""}
                  </span>
                ))}
                .
              </p>
            ) : null}
          </div>
        </Container>
      </section>

      {/* Fleet discovery — same carousel component and copy as the homepage */}
      <FleetCarousel />

      {/* Our Brands — identical to the homepage section */}
      <BrandsShowcase />

      {/* Happy Clients / Rating — homepage rating style, with a metric
          contextual to this service */}
      <ServiceRatingSection
        eyebrow={t("detail.ratingEyebrow")}
        title={hd("rating", t("detail.ratingTitleTemplate", { name: service.name }))}
        metricIcon={MetricIcon}
        metricValue={service.ratingMetric.value}
        metricLabel={service.ratingMetric.label}
        reviewsCaption={t("detail.reviewsCaption")}
        outOf5Label={t("detail.outOf5")}
      />

      {/* Service content zone */}
      <Section tone="ivory">
      <Container>
        {/* Long-form SEO copy, with natural internal links. Copy that uses
            heading / list / image markers (lib/service-body.ts) renders as
            structured sections; plain paragraphs render exactly as before. */}
        {bodyBlocks.some((block) => block.type !== "paragraph") ? (
          <Reveal className="max-w-3xl">
            <ServiceBody blocks={bodyBlocks} />
          </Reveal>
        ) : (
          <Reveal className="max-w-3xl space-y-5">
            {service.longDescription.map((paragraph, index) => (
              <RichParagraph key={index} text={paragraph} />
            ))}
          </Reveal>
        )}

        {/* Benefits — omitted when a service has none (its body copy
            carries its own benefits section) */}
        {service.benefits.length > 0 ? (
        <div className="mt-20">
          <Reveal>
            <SectionHeading eyebrow={t("detail.benefitsEyebrow")} title={hd("benefits", t("detail.benefitsTitle"))} align="left" tone="light" />
          </Reveal>
          <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {service.benefits.map((benefit, index) => (
              <Reveal key={benefit} as="li" delay={Math.min(index * 50, 300)} className="flex items-start gap-2.5 text-sm text-graphite">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" strokeWidth={2} />
                {benefit}
              </Reveal>
            ))}
          </ul>
        </div>
        ) : null}

        {/* Why Choose Apex */}
        {service.whyChoose.length > 0 ? (
        <div className="mt-20">
          <Reveal>
            <SectionHeading
              eyebrow={t("detail.whyApexEyebrow")}
              title={hd("whyChoose", t("detail.whyChooseTitleTemplate", { name: service.name }))}
              align="left"
              tone="light"
            />
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {service.whyChoose.map((reason, index) => (
              <Reveal key={reason} delay={Math.min(index * 80, 320)} className="flex items-start gap-3">
                <Star className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" strokeWidth={1.5} />
                <p className="text-sm leading-relaxed text-graphite">{reason}</p>
              </Reveal>
            ))}
          </div>
        </div>
        ) : null}
      </Container>
      </Section>

      {/* Other Services — homepage-style cards, desktop 3-up / mobile swipe */}
      <OtherServicesGrid
        services={otherServices}
        eyebrow={t("otherServices.eyebrow")}
        title={hd("otherServices", t("otherServices.title"))}
        subtitle={t("otherServices.subtitle")}
        learnMoreLabel={t("learnMore")}
      />

      {/* Compact service-area coverage strip, before the FAQ */}
      <CoverageBlock />

      {/* FAQ — redesigned to match the FAQ Hub's premium dark presentation */}
      <ServiceFaqSection
        faqs={service.faqs}
        eyebrow={t("detail.faqEyebrow")}
        title={hd("faq", t("detail.faqTitleTemplate", { name: service.name }))}
        subtitle={t("detail.faqSubtitle")}
        viewAllLabel={t("detail.viewAllFaqs")}
      />

      <BookingCTA
        backgroundImage={false}
        eyebrow={t("finalCta.eyebrow")}
        heading={t("finalCta.heading")}
        subtitle={t("finalCta.subtitle")}
      />
    </div>
  );
}
