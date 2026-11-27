import {
  JokiServiceRouteView,
  buildJokiServiceMetadata,
} from "@/components/JokiServiceRouteView";

export const metadata = buildJokiServiceMetadata("skripsi");

export default function SkripsiPage() {
  return <JokiServiceRouteView serviceKey="skripsi" />;
}
