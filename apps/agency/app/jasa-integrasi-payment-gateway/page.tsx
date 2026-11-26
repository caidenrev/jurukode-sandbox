import {
  AgencyServiceRouteView,
  buildAgencyServiceMetadata,
} from "@/components/AgencyServiceRouteView";

export const metadata = buildAgencyServiceMetadata("payment");

export default function JasaIntegrasiPaymentGatewayPage() {
  return <AgencyServiceRouteView serviceKey="payment" />;
}
