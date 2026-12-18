import type { FleetCategory } from "@/data/fleet";

/**
 * B2B (trade partner) airport-transfer pricing — single place to change the
 * partner discounts shown on /b2b-rates.
 *
 * The discount is applied on top of the live one-way airport rate of each
 * vehicle (`vehicle.rates.airport`, admin-editable in the fleet CMS), so a
 * rate change in the admin panel flows into the partner page automatically.
 * Electric vehicles follow their body category (a Tesla Model Y is an SUV).
 */
export const B2B_DISCOUNT_PERCENT: Record<FleetCategory, number> = {
  "Ultra-Luxury": 10,
  Sedan: 10,
  SUV: 10,
  Van: 20,
};

/** Order the categories appear on the partner page. */
export const B2B_CATEGORY_ORDER: FleetCategory[] = ["Ultra-Luxury", "Sedan", "SUV", "Van"];

/** B2B airport rate in whole AED, rounded to the nearest dirham. */
export function b2bAirportRate(standardRate: number, category: FleetCategory): number {
  return Math.round(standardRate * (1 - B2B_DISCOUNT_PERCENT[category] / 100));
}
