import {
  JokiServiceRouteView,
  buildJokiServiceMetadata,
} from "@/components/JokiServiceRouteView";

export const metadata = buildJokiServiceMetadata("coding");

export default function JokiCodingPage() {
  return <JokiServiceRouteView serviceKey="coding" />;
}
