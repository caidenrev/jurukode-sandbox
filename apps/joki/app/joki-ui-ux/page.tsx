import {
  JokiServiceRouteView,
  buildJokiServiceMetadata,
} from "@/components/JokiServiceRouteView";

export const metadata = buildJokiServiceMetadata("uiux");

export default function JokiUiUxPage() {
  return <JokiServiceRouteView serviceKey="uiux" />;
}
