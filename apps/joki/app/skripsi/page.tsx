import {
  JokiServiceRouteView,
  generateJokiServiceMetadata,
} from "@/components/JokiServiceRouteView";

export function generateMetadata() {
  return generateJokiServiceMetadata("skripsi");
}

export default function SkripsiPage() {
  return <JokiServiceRouteView serviceKey="skripsi" />;
}
