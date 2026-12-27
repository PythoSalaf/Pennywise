import { View } from "react-native";
import Animated, {
  Extrapolation,
  SharedValue,
  interpolate,
  useAnimatedStyle,
} from "react-native-reanimated";

type DotProps = { index: number; x: SharedValue<number>; width: number };

function Dot({ index, x, width }: DotProps) {
  const style = useAnimatedStyle(() => {
    const input = [(index - 1) * width, index * width, (index + 1) * width];
    return {
      width: interpolate(x.value, input, [8, 28, 8], Extrapolation.CLAMP),
      opacity: interpolate(
        x.value,
        input,
        [0.35, 1, 0.35],
        Extrapolation.CLAMP,
      ),
    };
  });

  return (
    <Animated.View style={style} className="h-2 mx-1 rounded-full bg-lime" />
  );
}

type Props = { count: number; x: SharedValue<number>; width: number };

export default function PaginationDots({ count, x, width }: Props) {
  return (
    <View
      importantForAccessibility="no-hide-descendants"
      accessibilityElementsHidden
      className="flex-row items-center justify-center"
    >
      {Array.from({ length: count }).map((_, i) => (
        <Dot key={i} index={i} x={x} width={width} />
      ))}
    </View>
  );
}
