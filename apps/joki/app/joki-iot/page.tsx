import {
  JokiServiceRouteView,
  buildJokiServiceMetadata,
} from "@/components/JokiServiceRouteView";

export const metadata = buildJokiServiceMetadata("iot");

export default function JokiIotPage() {
  return <JokiServiceRouteView serviceKey="iot" />;
}
