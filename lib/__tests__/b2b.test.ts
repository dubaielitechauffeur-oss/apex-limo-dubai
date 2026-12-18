import { describe, it, expect } from "vitest";
import { b2bAirportRate, B2B_DISCOUNT_PERCENT } from "@/lib/b2b";

describe("B2B partner airport rates", () => {
  it("uses the agreed discount per category", () => {
    expect(B2B_DISCOUNT_PERCENT).toEqual({ "Ultra-Luxury": 10, Sedan: 10, SUV: 10, Van: 20 });
  });

  it("takes 10% off Ultra-Luxury, Sedan and SUV", () => {
    expect(b2bAirportRate(2490, "Ultra-Luxury")).toBe(2241);
    expect(b2bAirportRate(690, "Sedan")).toBe(621);
    expect(b2bAirportRate(790, "SUV")).toBe(711);
  });

  it("takes 20% off Van", () => {
    expect(b2bAirportRate(345, "Van")).toBe(276);
    expect(b2bAirportRate(745, "Van")).toBe(596);
  });

  it("rounds to a whole dirham", () => {
    expect(Number.isInteger(b2bAirportRate(445, "SUV"))).toBe(true);
  });
});
