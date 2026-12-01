import {
  JokiServiceRouteView,
  generateJokiServiceMetadata,
} from "@/components/JokiServiceRouteView";

export function generateMetadata() {
  return generateJokiServiceMetadata("ml");
}

export default function JokiMachineLearningPage() {
  return <JokiServiceRouteView serviceKey="ml" />;
}
