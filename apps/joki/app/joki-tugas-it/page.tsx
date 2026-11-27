import {
  JokiServiceRouteView,
  buildJokiServiceMetadata,
} from "@/components/JokiServiceRouteView";

export const metadata = buildJokiServiceMetadata("tugas");

export default function JokiTugasItPage() {
  return <JokiServiceRouteView serviceKey="tugas" />;
}
