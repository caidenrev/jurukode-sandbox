import {
  JokiServiceRouteView,
  buildJokiServiceMetadata,
} from "@/components/JokiServiceRouteView";

export const metadata = buildJokiServiceMetadata("diagram");

export default function JokiDiagramSistemPage() {
  return <JokiServiceRouteView serviceKey="diagram" />;
}
