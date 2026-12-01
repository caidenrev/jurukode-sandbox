import {
  JokiServiceRouteView,
  generateJokiServiceMetadata,
} from "@/components/JokiServiceRouteView";

export function generateMetadata() {
  return generateJokiServiceMetadata("coding");
}

export default function JokiCodingPage() {
  return <JokiServiceRouteView serviceKey="coding" />;
}
