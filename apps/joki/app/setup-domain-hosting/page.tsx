import {
  JokiServiceRouteView,
  generateJokiServiceMetadata,
} from "@/components/JokiServiceRouteView";

export function generateMetadata() {
  return generateJokiServiceMetadata("hosting");
}

export default function SetupDomainHostingPage() {
  return <JokiServiceRouteView serviceKey="hosting" />;
}
