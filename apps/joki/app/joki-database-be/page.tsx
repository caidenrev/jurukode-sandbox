import {
  JokiServiceRouteView,
  generateJokiServiceMetadata,
} from "@/components/JokiServiceRouteView";

export function generateMetadata() {
  return generateJokiServiceMetadata("database");
}

export default function JokiDatabaseBePage() {
  return <JokiServiceRouteView serviceKey="database" />;
}
