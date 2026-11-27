import {
  JokiServiceRouteView,
  buildJokiServiceMetadata,
} from "@/components/JokiServiceRouteView";

export const metadata = buildJokiServiceMetadata("aplikasi");

export default function JokiAplikasiPage() {
  return <JokiServiceRouteView serviceKey="aplikasi" />;
}
