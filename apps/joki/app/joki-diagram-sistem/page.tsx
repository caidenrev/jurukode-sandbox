import {
  JokiServiceRouteView,
  generateJokiServiceMetadata,
} from "@/components/JokiServiceRouteView";

export function generateMetadata() {
  return generateJokiServiceMetadata("diagram");
}

export default function JokiDiagramSistemPage() {
  return <JokiServiceRouteView serviceKey="diagram" />;
}
