import {
  ReactNode,
  createContext,
  useContext,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { StyleSheet, View, useColorScheme } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { useSettings } from "../store/useSettings";
import { COLORS, Scheme } from "./palette";
import { buildTheme } from "./theme";

const Ctx = createContext<{ scheme: Scheme }>({ scheme: "dark" });
export const useTheme = () => useContext(Ctx);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const mode = useSettings((s) => s.themeMode);
  const system = useColorScheme();
  const scheme: Scheme =
    mode === "system" ? (system === "light" ? "light" : "dark") : mode;
  const style = useMemo(() => buildTheme(scheme), [scheme]);
  const value = useMemo(() => ({ scheme }), [scheme]);

  // Cross-fade: cover the screen with the old background, then fade it out
  const bg = COLORS[scheme].app;
  const prev = useRef(bg);
  const [overlay, setOverlay] = useState(bg);
  const fade = useSharedValue(0);

  useLayoutEffect(() => {
    if (prev.current !== bg) {
      setOverlay(prev.current);
      fade.value = 1;
      fade.value = withTiming(0, { duration: 350 });
      prev.current = bg;
    }
  }, [bg]);

  const overLayStyle = useAnimatedStyle(() => ({ opacity: fade.value }));

  return (
    <Ctx.Provider value={value}>
      <View style={style} className="flex-1 bg-app">
        {children}
        <Animated.View
          pointerEvents="none"
          style={[
            StyleSheet.absoluteFill,
            overLayStyle,
            { backgroundColor: overlay },
          ]}
        />
      </View>
    </Ctx.Provider>
  );
};
