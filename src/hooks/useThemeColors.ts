import { useMemo } from "react";
import { BRAND_GRADIENT, COLORS } from "../theme/palette";
import { useTheme } from "../theme/ThemeProvider";

export function useThemeColors() {
  const { scheme } = useTheme();
  return useMemo(
    () => ({ ...COLORS[scheme], gradient: BRAND_GRADIENT, scheme }),
    [scheme],
  );
}
