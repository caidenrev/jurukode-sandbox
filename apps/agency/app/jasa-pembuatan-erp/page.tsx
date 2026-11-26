import {
  AgencyServiceRouteView,
  buildAgencyServiceMetadata,
} from "@/components/AgencyServiceRouteView";

export const metadata = buildAgencyServiceMetadata("erp");

export default function JasaPembuatanErpPage() {
  return <AgencyServiceRouteView serviceKey="erp" />;
}
