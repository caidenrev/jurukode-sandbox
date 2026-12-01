import {
  JokiServiceRouteView,
  generateJokiServiceMetadata,
} from "@/components/JokiServiceRouteView";

export function generateMetadata() {
  return generateJokiServiceMetadata("web");
}

export default function JokiWebPage() {
  return <JokiServiceRouteView serviceKey="web" />;
}
