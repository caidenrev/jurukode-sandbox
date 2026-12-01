import {
  AgencyServiceRouteView,
  generateAgencyServiceMetadata,
} from "@/components/AgencyServiceRouteView";

export function generateMetadata() {
  return generateAgencyServiceMetadata("erp");
}

export default function JasaPembuatanErpPage() {
  return <AgencyServiceRouteView serviceKey="erp" />;
}
