import { FadeIn, FadeInDown, useReducedMotion } from "react-native-reanimated";

export function useMotion() {
  const reduced = useReducedMotion();
  return { reduced };
}

// Entrance animation that becomes a short fade when motion is reduced
export function useEntering(delay = 0) {
  const { reduced } = useMotion();
  return reduced
    ? FadeIn.duration(150)
    : FadeInDown.delay(delay).springify().damping(15);
}
