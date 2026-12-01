import {
  AgencyServiceRouteView,
  generateAgencyServiceMetadata,
} from "@/components/AgencyServiceRouteView";

export function generateMetadata() {
  return generateAgencyServiceMetadata("uiux");
}

export default function ServicesUiUxDesignPage() {
  return <AgencyServiceRouteView serviceKey="uiux" />;
}
