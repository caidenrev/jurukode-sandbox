import {
  JokiServiceRouteView,
  buildJokiServiceMetadata,
} from "@/components/JokiServiceRouteView";

export const metadata = buildJokiServiceMetadata("hosting");

export default function SetupDomainHostingPage() {
  return <JokiServiceRouteView serviceKey="hosting" />;
}
