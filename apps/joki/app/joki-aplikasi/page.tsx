import {
  JokiServiceRouteView,
  generateJokiServiceMetadata,
} from "@/components/JokiServiceRouteView";

export function generateMetadata() {
  return generateJokiServiceMetadata("aplikasi");
}

export default function JokiAplikasiPage() {
  return <JokiServiceRouteView serviceKey="aplikasi" />;
}
