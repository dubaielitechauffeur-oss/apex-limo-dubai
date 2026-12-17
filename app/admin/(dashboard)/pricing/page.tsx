import type { Metadata } from "next";
import { requirePermission } from "@/lib/permissions/guard";
import { PERMISSIONS } from "@/lib/permissions/catalog";
import { hasPermission, isSuperAdmin } from "@/lib/permissions/context";
import { listVehicleRates } from "@/lib/cms/fleet";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { PricingRateRow } from "@/components/admin/pricing/PricingRateRow";
import { updateVehicleRatesAction } from "./actions";

export const metadata: Metadata = { title: "Pricing — Admin" };

export default async function PricingPage() {
  const ctx = await requirePermission(PERMISSIONS.PRICING_READ);
  const canUpdate = isSuperAdmin(ctx) || hasPermission(ctx, PERMISSIONS.PRICING_UPDATE);
  const result = await listVehicleRates();
  const vehicles = result.success ? result.data : [];

  return (
    <div>
      <PageHeader
        title="Pricing"
        subtitle="Chauffeur rates (AED) per vehicle, per package. These are the only prices the public site shows — on the homepage fleet carousel, the Fleet listing and category pages, each vehicle's page and its Google structured data. A saved change goes live straight away; a rate left at 0 shows as “Price on request”."
      />

      {!result.success ? (
        <p className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">{result.error}</p>
      ) : vehicles.length === 0 ? (
        <p className="rounded-lg border border-gray-200 bg-white p-6 text-sm text-gray-500">
          No vehicles yet — add one under Fleet first.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
          <table className="w-full min-w-[820px] border-collapse">
            <thead>
              <tr className="border-b border-gray-200 text-start text-xs font-semibold uppercase tracking-wide text-gray-500">
                <th className="ps-5 pe-4 py-3 text-start">Vehicle</th>
                <th className="pe-4 py-3 text-start">Status</th>
                {/* The schema field is `oneHour`, but the rate it holds is the
                    2-hour minimum package every public page sells — see
                    PricingRateRow. Labeling this column "1 Hour" invited
                    whoever edits rates to price a package that isn't sold. */}
                <th className="pe-3 py-3 text-start">2 Hours</th>
                <th className="pe-3 py-3 text-start">5 Hours</th>
                <th className="pe-3 py-3 text-start">10 Hours</th>
                <th className="pe-3 py-3 text-start">Airport</th>
                <th className="pe-3 py-3 text-start">Extra Hr</th>
                <th className="pe-3 py-3 text-start">+City</th>
                <th className="pe-5 py-3 text-start" />
              </tr>
            </thead>
            <tbody>
              {vehicles.map((vehicle) => (
                <PricingRateRow key={vehicle.id} vehicle={vehicle} onUpdate={updateVehicleRatesAction.bind(null, vehicle.id)} readOnly={!canUpdate} />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
