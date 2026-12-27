import { useMemo } from "react";
import { buildTheme } from "../theme/theme";

export function useDarkScope() {
  return useMemo(() => buildTheme("dark"), []);
}
