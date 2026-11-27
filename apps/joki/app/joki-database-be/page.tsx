import {
  JokiServiceRouteView,
  buildJokiServiceMetadata,
} from "@/components/JokiServiceRouteView";

export const metadata = buildJokiServiceMetadata("database");

export default function JokiDatabaseBePage() {
  return <JokiServiceRouteView serviceKey="database" />;
}
