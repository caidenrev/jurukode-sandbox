import {
  AgencyServiceRouteView,
  generateAgencyServiceMetadata,
} from "@/components/AgencyServiceRouteView";

export function generateMetadata() {
  return generateAgencyServiceMetadata("website");
}

export default function JasaPembuatanWebsitePage() {
  return <AgencyServiceRouteView serviceKey="website" />;
}
