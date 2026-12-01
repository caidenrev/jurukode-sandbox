import {
  JokiServiceRouteView,
  generateJokiServiceMetadata,
} from "@/components/JokiServiceRouteView";

export function generateMetadata() {
  return generateJokiServiceMetadata("iot");
}

export default function JokiIotPage() {
  return <JokiServiceRouteView serviceKey="iot" />;
}
