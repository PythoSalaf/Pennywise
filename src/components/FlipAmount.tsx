import { useEffect } from "react";
import { Text, View } from "react-native";
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { useMotion } from "../hooks/useMotion";
import { formatNaira, nairaText } from "../utils/money";

type Props = { kobo: number; hidden: boolean; total: number };

export default function FlipAmount({ kobo, hidden, total }: Props) {
  const { reduced } = useMotion();
  const p = useSharedValue(hidden ? 1 : 0);

  useEffect(() => {
    p.value = withTiming(hidden ? 1 : 0, { duration: reduced ? 0 : 480 });
  }, [hidden, reduced]);

  const front = useAnimatedStyle(() => ({
    transform: [
      { perspective: 900 },
      { rotateX: `${interpolate(p.value, [0, 1], [0, 180])}deg` },
    ],
  }));
  const back = useAnimatedStyle(() => ({
    transform: [
      { perspective: 900 },
      { rotateX: `${interpolate(p.value, [0, 1], [180, 360])}deg` },
    ],
  }));

  const { whole, cents } = formatNaira(kobo);

  return (
    <View
      accessible
      accessibilityLabel={
        hidden ? "Balance hidden" : `Total balance ${nairaText(total)}`
      }
      className="h-[52px] justify-center"
    >
      <Animated.View style={[front, { backfaceVisibility: "hidden" }]}>
        <Text className="font-jakarta-extrabold text-[36px] text-white">
          {"\u20A6"}
          {whole}
          <Text className="text-xl font-jakarta-bold">.{cents}</Text>
        </Text>
      </Animated.View>
      <Animated.View
        style={[back, { backfaceVisibility: "hidden", position: "absolute" }]}
      >
        <Text className="font-jakarta-extrabold text-[36px] text-white">
          {"\u20A6"} {"\u2022\u2022\u2022\u2022\u2022\u2022"}
        </Text>
      </Animated.View>
    </View>
  );
}
