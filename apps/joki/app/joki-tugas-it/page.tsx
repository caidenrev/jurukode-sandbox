import {
  JokiServiceRouteView,
  generateJokiServiceMetadata,
} from "@/components/JokiServiceRouteView";

export function generateMetadata() {
  return generateJokiServiceMetadata("tugas");
}

export default function JokiTugasItPage() {
  return <JokiServiceRouteView serviceKey="tugas" />;
}
