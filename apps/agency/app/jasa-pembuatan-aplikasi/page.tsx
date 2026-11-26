import {
  AgencyServiceRouteView,
  buildAgencyServiceMetadata,
} from "@/components/AgencyServiceRouteView";

export const metadata = buildAgencyServiceMetadata("mobile");

export default function JasaPembuatanAplikasiPage() {
  return <AgencyServiceRouteView serviceKey="mobile" />;
}
