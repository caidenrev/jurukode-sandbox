import {
  JokiServiceRouteView,
  buildJokiServiceMetadata,
} from "@/components/JokiServiceRouteView";

export const metadata = buildJokiServiceMetadata("ml");

export default function JokiMachineLearningPage() {
  return <JokiServiceRouteView serviceKey="ml" />;
}
