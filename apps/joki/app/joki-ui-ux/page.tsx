import {
  JokiServiceRouteView,
  generateJokiServiceMetadata,
} from "@/components/JokiServiceRouteView";

export function generateMetadata() {
  return generateJokiServiceMetadata("uiux");
}

export default function JokiUiUxPage() {
  return <JokiServiceRouteView serviceKey="uiux" />;
}
