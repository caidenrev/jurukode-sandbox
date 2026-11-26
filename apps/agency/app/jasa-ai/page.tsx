import {
  AgencyServiceRouteView,
  buildAgencyServiceMetadata,
} from "@/components/AgencyServiceRouteView";

export const metadata = buildAgencyServiceMetadata("ai");

export default function JasaAiPage() {
  return <AgencyServiceRouteView serviceKey="ai" />;
}
