import {
  AgencyServiceRouteView,
  generateAgencyServiceMetadata,
} from "@/components/AgencyServiceRouteView";

export function generateMetadata() {
  return generateAgencyServiceMetadata("payment");
}

export default function JasaIntegrasiPaymentGatewayPage() {
  return <AgencyServiceRouteView serviceKey="payment" />;
}
