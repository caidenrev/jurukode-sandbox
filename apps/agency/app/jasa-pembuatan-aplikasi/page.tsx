import {
  AgencyServiceRouteView,
  generateAgencyServiceMetadata,
} from "@/components/AgencyServiceRouteView";

export function generateMetadata() {
  return generateAgencyServiceMetadata("mobile");
}

export default function JasaPembuatanAplikasiPage() {
  return <AgencyServiceRouteView serviceKey="mobile" />;
}
