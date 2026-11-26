import {
  AgencyServiceRouteView,
  buildAgencyServiceMetadata,
} from "@/components/AgencyServiceRouteView";

export const metadata = buildAgencyServiceMetadata("website");

export default function JasaPembuatanWebsitePage() {
  return <AgencyServiceRouteView serviceKey="website" />;
}
