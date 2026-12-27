import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { useHaptics } from "../hooks/useHaptics";
import { useEntering } from "../hooks/useMotion";
import { useThemeColors } from "../hooks/useThemeColors";

type Props = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  index: number;
  primary?: boolean;
  onPress?: () => void;
};

export default function ActionButton({
  icon,
  label,
  index,
  primary,
  onPress,
}: Props) {
  const c = useThemeColors();
  const { tap } = useHaptics();
  const entering = useEntering(120 + index * 70);
  const scale = useSharedValue(1);
  const style = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View entering={entering} className="items-center flex-1">
      <Pressable
        onPress={() => {
          tap();
          onPress?.();
        }}
        onPressIn={() => (scale.value = withSpring(0.9))}
        onPressOut={() => (scale.value = withSpring(1))}
        accessibilityRole="button"
        accessibilityLabel={label}
        className="items-center gap-2"
      >
        <Animated.View
          style={style}
          className={`w-[60px] h-[60px] rounded-[20px] items-center justify-center ${
            primary ? "bg-lime" : "bg-card border border-line"
          }`}
        >
          <Ionicons name={icon} size={26} color={primary ? c.onLime : c.ink} />
        </Animated.View>
        <Text className="font-jakarta-semibold text-[13px] text-ink">
          {label}
        </Text>
      </Pressable>
    </Animated.View>
  );
}
