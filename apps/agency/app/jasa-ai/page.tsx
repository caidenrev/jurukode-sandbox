import {
  AgencyServiceRouteView,
  generateAgencyServiceMetadata,
} from "@/components/AgencyServiceRouteView";

export function generateMetadata() {
  return generateAgencyServiceMetadata("ai");
}

export default function JasaAiPage() {
  return <AgencyServiceRouteView serviceKey="ai" />;
}
