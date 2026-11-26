import {
  AgencyServiceRouteView,
  buildAgencyServiceMetadata,
} from "@/components/AgencyServiceRouteView";

export const metadata = buildAgencyServiceMetadata("uiux");

export default function ServicesUiUxDesignPage() {
  return <AgencyServiceRouteView serviceKey="uiux" />;
}
