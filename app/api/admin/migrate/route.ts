import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { prisma } from "@/lib/db";
import type { PrismaClient } from "@/lib/generated/prisma/client";
import { FLEET } from "@/data/fleet";
import { SERVICES, type Service } from "@/data/services";
import type { Locale } from "@/i18n/routing";
import { routing } from "@/i18n/routing";
import type { Prisma } from "@/lib/generated/prisma/client";
import { getAuthzContext, isSuperAdmin } from "@/lib/permissions/context";
import { revalidatePublicServices } from "@/lib/cms/revalidate";

const MIGRATE_SECRET = process.env.MIGRATE_SECRET;

/**
 * Constant-time comparison for the shared migrate secret.
 *
 * `===` on secrets short-circuits at the first differing byte, so response
 * timing leaks how much of a guess was correct and the secret can be
 * recovered byte by byte. Length is compared first because `timingSafeEqual`
 * throws on unequal buffer lengths — that check leaks only the length, which
 * is not sensitive here.
 */
function secretMatches(provided: string | null): boolean {
  if (!MIGRATE_SECRET || !provided) return false;
  const a = Buffer.from(provided);
  const b = Buffer.from(MIGRATE_SECRET);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

function broadcast(value: string): Record<Locale, string> {
  const out = {} as Record<Locale, string>;
  for (const locale of routing.locales) out[locale] = value;
  return out;
}

function emptySeo(title: Record<Locale, string>, description: Record<Locale, string>): Prisma.InputJsonValue {
  return { title, description, ogImageId: null, canonical: null, noIndex: false, noFollow: false };
}

const CATEGORY_SLUG: Record<string, string> = {
  Sedan: "sedan",
  SUV: "suv",
  Van: "van",
  "Ultra-Luxury": "ultra-luxury",
};

function mimeTypeFor(filename: string): string {
  if (filename.endsWith(".webp")) return "image/webp";
  if (filename.endsWith(".png")) return "image/png";
  return "image/jpeg";
}

/**
 * Replaces every existing vehicle's gallery with whatever data/fleet.ts
 * currently declares.
 *
 * The normal import path above only ever touches vehicles that don't exist
 * yet, and prisma/migrate-fleet-content.ts only imports images when a
 * vehicle has none — both deliberately, so a re-run can't wipe a gallery an
 * admin curated by hand. That means neither one can push replacement
 * photography to an environment whose database is already populated, which
 * is why refreshed images show up locally but not on a deployed site.
 *
 * This action is the explicit, opt-in way to do that. It is destructive by
 * design: it drops the VehicleImage rows for each vehicle it touches and
 * rebuilds them from the data file, so any hand-picked gallery ordering in
 * the admin panel is replaced. It is never part of the default request.
 */
async function resyncVehicleImages(prisma: PrismaClient) {
  const results = { vehiclesUpdated: 0, imagesLinked: 0, skipped: [] as string[], errors: [] as string[] };

  for (const vehicle of FLEET) {
    try {
      const row = await prisma.vehicle.findUnique({ where: { slug: vehicle.slug } });
      if (!row) {
        results.skipped.push(`${vehicle.slug}: not in database`);
        continue;
      }

      const images = vehicle.images ?? [];
      if (images.length === 0) {
        results.skipped.push(`${vehicle.slug}: no images declared`);
        continue;
      }

      // Detach first so the gallery ends up with exactly the declared
      // images, in the declared order — no leftovers from a longer set.
      await prisma.vehicleImage.deleteMany({ where: { vehicleId: row.id } });

      for (const [sortOrder, image] of images.entries()) {
        const filename = image.src.split("/").pop() ?? image.src;
        const alt = image.alt as unknown as Prisma.InputJsonValue;

        // MediaItem.url is not unique, so reuse by lookup rather than
        // upsert. Alt text is refreshed on reuse so re-worded descriptions
        // reach an item that some earlier run already created.
        const existing = await prisma.mediaItem.findFirst({ where: { url: image.src } });
        const media = existing
          ? await prisma.mediaItem.update({ where: { id: existing.id }, data: { alt } })
          : await prisma.mediaItem.create({
              data: {
                filename,
                originalFilename: filename,
                mimeType: mimeTypeFor(filename),
                sizeBytes: 0,
                alt,
                type: "image",
                variant: "original",
                storageProvider: "local",
                storagePath: image.src,
                url: image.src,
              },
            });

        await prisma.vehicleImage.create({ data: { vehicleId: row.id, mediaId: media.id, sortOrder } });
        results.imagesLinked++;
      }

      results.vehiclesUpdated++;
    } catch (e) {
      results.errors.push(`${vehicle.slug}: ${e}`);
    }
  }

  return results;
}

/** The `seo` JSON for a new service row: the data file's own meta/H1 when it
 *  declares them, otherwise the name + summary default every service got. */
function serviceSeo(service: Service): Prisma.InputJsonValue {
  if (!service.seo) {
    return emptySeo(service.name, service.shortDescription);
  }
  return {
    title: service.seo.title,
    description: service.seo.description,
    h1: service.seo.h1 ?? {},
    headings: service.seo.headings ?? {},
    ogImageId: null,
    canonical: null,
    noIndex: false,
    noFollow: false,
  } as Prisma.InputJsonValue;
}

/**
 * Creates any service in data/services.ts that the database does not have
 * yet, with its FAQs. Existing rows are skipped and never modified, so this
 * can't overwrite an editor's changes — the same rule as the vehicle import.
 * New services are appended after the existing ones in the admin ordering.
 */
async function importMissingServices(prisma: PrismaClient, results: { created: number; skipped: number; errors: string[] }) {
  const last = await prisma.service.findFirst({ orderBy: { sortOrder: "desc" }, select: { sortOrder: true } });
  let sortOrder = (last?.sortOrder ?? -1) + 1;

  for (const service of SERVICES) {
    try {
      const existing = await prisma.service.findUnique({ where: { slug: service.slug }, select: { id: true } });
      if (existing) {
        results.skipped++;
        continue;
      }

      await prisma.$transaction(async (tx) => {
        const row = await tx.service.create({
          data: {
            slug: service.slug,
            name: service.name as unknown as Prisma.InputJsonValue,
            tagline: service.tagline as unknown as Prisma.InputJsonValue,
            heroSubtitle: service.heroSubtitle as unknown as Prisma.InputJsonValue,
            shortDescription: service.shortDescription as unknown as Prisma.InputJsonValue,
            longDescription: service.longDescription as unknown as Prisma.InputJsonValue,
            benefits: service.benefits as unknown as Prisma.InputJsonValue,
            whyChoose: service.whyChoose as unknown as Prisma.InputJsonValue,
            tags: service.tags as unknown as Prisma.InputJsonValue,
            ratingMetric: {
              value: service.ratingMetric.value,
              label: service.ratingMetric.label,
            } as unknown as Prisma.InputJsonValue,
            imageUrl: service.image.src,
            imageAlt: service.image.alt as unknown as Prisma.InputJsonValue,
            seo: serviceSeo(service),
            status: "published",
            publishedAt: new Date(),
            sortOrder: sortOrder++,
          },
        });
        for (const [faqIndex, faq] of service.faqs.entries()) {
          await tx.faq.create({
            data: {
              serviceId: row.id,
              question: faq.question as unknown as Prisma.InputJsonValue,
              answer: faq.answer as unknown as Prisma.InputJsonValue,
              sortOrder: faqIndex,
            },
          });
        }
      });
      results.created++;
      // The deploy that added this service prerendered its page while the
      // row did not exist yet, so the cached copy is a 404 that would
      // otherwise stand for the 24-hour ISR window. Mark it (and the listing,
      // homepage grid, footer and sitemap) stale now.
      revalidatePublicServices(service.slug);
    } catch (e) {
      results.errors.push(`service ${service.slug}: ${e}`);
    }
  }
}

export async function POST(request: Request) {
  // Accept either a super_admin session (admin panel button) or the shared
  // MIGRATE_SECRET header (CLI/curl automation). No hardcoded fallback —
  // if MIGRATE_SECRET is not set in the environment, only session-authed
  // super_admins can trigger this.
  const ctx = await getAuthzContext();
  const hasSession = isSuperAdmin(ctx);
  const hasSecret = secretMatches(request.headers.get("x-migrate-secret"));
  if (!hasSession && !hasSecret) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Body is optional — an empty request keeps the original import behaviour.
  const action = await request
    .json()
    .then((body: unknown) => (body as { action?: string } | null)?.action)
    .catch(() => undefined);

  // Reuses the shared, pooled client instead of constructing a fresh Pool +
  // PrismaClient per request. Every call to this endpoint previously opened
  // its own connection pool and, on any path that threw before the `finally`,
  // leaked it — a fast way to exhaust Postgres connections from an endpoint
  // whose whole job is heavy write traffic.
  if (action === "resync-images") {
    try {
      const imageResults = await resyncVehicleImages(prisma);
      return NextResponse.json({
        success: imageResults.errors.length === 0,
        message: `Image re-sync complete: ${imageResults.vehiclesUpdated} vehicle(s) updated, ${imageResults.imagesLinked} image(s) linked`,
        ...imageResults,
      });
    } catch (error) {
      // Never surface a raw Prisma error to the caller: it can carry table and
      // column names, and this endpoint is reachable with a shared secret.
      console.error("[api/admin/migrate] resync-images failed:", error);
      return NextResponse.json({ error: "Image re-sync failed. See server logs." }, { status: 500 });
    }
  }

  const results = { created: 0, skipped: 0, errors: [] as string[] };

  try {
    // Migrate vehicles
    const categories = await prisma.vehicleCategory.findMany();
    const categoryIdBySlug = new Map(categories.map((c) => [c.slug, c.id]));

    for (const [index, vehicle] of FLEET.entries()) {
      try {
        const categoryId = categoryIdBySlug.get(CATEGORY_SLUG[vehicle.category]);
        if (!categoryId) {
          results.errors.push(`No category for ${vehicle.slug}`);
          continue;
        }

        const existing = await prisma.vehicle.findUnique({ where: { slug: vehicle.slug } });
        if (existing) {
          results.skipped++;
          continue;
        }

        const row = await prisma.vehicle.create({
          data: {
            slug: vehicle.slug,
            name: vehicle.name,
            brand: vehicle.brand,
            model: vehicle.model,
            categoryId,
            isElectric: vehicle.isElectric ?? false,
            isFeatured: false,
            isPlaceholder: vehicle.isPlaceholder ?? false,
            tagline: vehicle.tagline as unknown as Prisma.InputJsonValue,
            description: vehicle.description as unknown as Prisma.InputJsonValue,
            longDescription: vehicle.longDescription as unknown as Prisma.InputJsonValue,
            idealFor: vehicle.idealFor as unknown as Prisma.InputJsonValue,
            features: vehicle.features as unknown as Prisma.InputJsonValue,
            whyChoose: vehicle.whyChoose as unknown as Prisma.InputJsonValue,
            badge: (vehicle.badge ?? null) as unknown as Prisma.InputJsonValue,
            passengers: vehicle.passengers,
            luggage: vehicle.luggage ?? 0,
            rates: vehicle.rates as unknown as Prisma.InputJsonValue,
            seo: emptySeo(broadcast(vehicle.name), vehicle.description as unknown as Record<Locale, string>),
            status: "published",
            publishedAt: new Date(),
            sortOrder: index,
          },
        });

        // Images
        if (vehicle.images && vehicle.images.length > 0) {
          for (const [imgIndex, image] of vehicle.images.entries()) {
            const filename = image.src.split("/").pop() ?? image.src;
            const mimeType = filename.endsWith(".webp") ? "image/webp" : filename.endsWith(".png") ? "image/png" : "image/jpeg";
            const mediaItem = await prisma.mediaItem.create({
              data: {
                filename,
                originalFilename: filename,
                mimeType,
                sizeBytes: 0,
                alt: image.alt as unknown as Prisma.InputJsonValue,
                type: "image",
                variant: "original",
                storageProvider: "local",
                storagePath: image.src,
                url: image.src,
              },
            });
            await prisma.vehicleImage.create({ data: { vehicleId: row.id, mediaId: mediaItem.id, sortOrder: imgIndex } });
          }
        }

        // FAQs
        for (const [faqIndex, faq] of vehicle.faqs.entries()) {
          await prisma.faq.create({
            data: {
              vehicleId: row.id,
              question: faq.question as unknown as Prisma.InputJsonValue,
              answer: faq.answer as unknown as Prisma.InputJsonValue,
              sortOrder: faqIndex,
            },
          });
        }

        results.created++;
      } catch (e) {
        results.errors.push(`${vehicle.slug}: ${e}`);
      }
    }

    // Services: picks up new pages added to data/services.ts (e.g. the
    // agency pages) without touching any service already in the database.
    await importMissingServices(prisma, results);
  } catch (error) {
    console.error("[api/admin/migrate] import failed:", error);
    return NextResponse.json({ error: "Migration failed. See server logs." }, { status: 500 });
  }

  return NextResponse.json({
    success: true,
    message: `Migration complete: ${results.created} created, ${results.skipped} skipped`,
    ...results,
  });
}
