import { Redirect } from "expo-router";
import { useSettings } from "../store/useSettings";

export default function Index() {
  const seen = useSettings((s) => s.seenOnboarding);
  return <Redirect href={seen ? "/home" : "/onboarding"} />;
}
