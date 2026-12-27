import { vars } from "nativewind";
import { COLORS, Scheme, hexToTriplet } from "./palette";

const kebab = (s: string) => s.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);

export function buildTheme(scheme: Scheme) {
  const entries = Object.entries(COLORS[scheme]).map(([key, hex]) => [
    `--${kebab(key)}`,
    hexToTriplet(hex),
  ]);
  return vars(Object.fromEntries(entries));
}
