import { Ionicons } from "@expo/vector-icons";
import { useEffect } from "react";
import { Pressable, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHaptics } from "../hooks/useHaptics";
import { useThemeColors } from "../hooks/useThemeColors";

type Icon = keyof typeof Ionicons.glyphMap;

const TABS: Record<string, { on: Icon; off: Icon; label: string }> = {
  home: { on: "home", off: "home-outline", label: "Home" },
  cards: { on: "card", off: "card-outline", label: "Cards" },
  insights: {
    on: "stats-chart",
    off: "stats-chart-outline",
    label: "Insights",
  },
  profile: { on: "person", off: "person-outline", label: "Profile" },
};

type TabBarProps = {
  state: { index: number; routes: { key: string; name: string }[] };
  emitter: { emit: (event: any) => any };
  navigateToTab: (routeKey: string) => void;
};

function TabItem({
  name,
  index,
  count,
  focused,
  onPress,
}: {
  name: string;
  index: number;
  count: number;
  focused: boolean;
  onPress: () => void;
}) {
  const c = useThemeColors();
  const tab = TABS[name];
  const scale = useSharedValue(1);

  useEffect(() => {
    if (focused) {
      scale.value = withSequence(
        withTiming(1.25, { duration: 120 }),
        withSpring(1, { damping: 8 }),
      );
    }
  }, [focused]);

  const style = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));
  const color = focused ? c.primaryText : c.muted;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityState={{ selected: focused }}
      accessibilityLabel={`${tab.label}, tab ${index + 1} of ${count}`}
      className="items-center justify-center flex-1"
    >
      <Animated.View style={style} className="items-center gap-1">
        <Ionicons name={focused ? tab.on : tab.off} size={24} color={color} />
        <Text
          maxFontSizeMultiplier={1.3}
          style={{ color }}
          className="font-jakarta-semibold text-[11px]"
        >
          {tab.label}
        </Text>
      </Animated.View>
    </Pressable>
  );
}

export default function TabBar({ state, emitter, navigateToTab }: TabBarProps) {
  const { tap } = useHaptics();
  const insets = useSafeAreaInsets();

  return (
    <View
      accessibilityRole="tablist"
      style={{ paddingBottom: Math.max(insets.bottom, 8) }}
      className="px-3 pt-2 border-t bg-card border-line"
    >
      <View className="flex-row min-h-[60px]">
        {state.routes.map((route, i) => {
          const focused = state.index === i;
          return (
            <TabItem
              key={route.key}
              name={route.name}
              index={i}
              count={state.routes.length}
              focused={focused}
              onPress={() => {
                const event = emitter.emit({
                  type: "tabPress",
                  target: route.key,
                  canPreventDefault: true,
                });
                if (!focused && !event.defaultPrevented) {
                  tap();
                  navigateToTab(route.key);
                }
              }}
            />
          );
        })}
      </View>
    </View>
  );
}
