import {
  JokiServiceRouteView,
  buildJokiServiceMetadata,
} from "@/components/JokiServiceRouteView";

export const metadata = buildJokiServiceMetadata("web");

export default function JokiWebPage() {
  return <JokiServiceRouteView serviceKey="web" />;
}
