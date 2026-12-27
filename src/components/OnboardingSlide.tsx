import { Text, View, useWindowDimensions } from "react-native";
import Animated, {
  Extrapolation,
  SharedValue,
  interpolate,
  useAnimatedStyle,
} from "react-native-reanimated";
import { Slide } from "../data/onboarding";
import OnboardingArt from "./OnboardingArt";

type Props = { slide: Slide; index: number; x: SharedValue<number> };

export default function OnboardingSlide({ slide, index, x }: Props) {
  const { width } = useWindowDimensions();

  const art = useAnimatedStyle(() => {
    const input = [(index - 1) * width, index * width, (index + 1) * width];
    return {
      opacity: interpolate(x.value, input, [0, 1, 0], Extrapolation.CLAMP),
      transform: [
        {
          translateX: interpolate(
            x.value,
            input,
            [width * 0.35, 0, -width * 0.35],
            Extrapolation.CLAMP,
          ),
        },
        {
          scale: interpolate(
            x.value,
            input,
            [0.7, 1, 0.7],
            Extrapolation.CLAMP,
          ),
        },
      ],
    };
  });

  const text = useAnimatedStyle(() => {
    const input = [(index - 0.6) * width, index * width, (index + 0.6) * width];
    return {
      opacity: interpolate(x.value, input, [0, 1, 0], Extrapolation.CLAMP),
      transform: [
        {
          translateY: interpolate(
            x.value,
            input,
            [36, 0, 36],
            Extrapolation.CLAMP,
          ),
        },
      ],
    };
  });

  return (
    <View style={{ width }} className="items-center justify-center flex-1 px-8">
      <Animated.View style={art} className="mb-8">
        <OnboardingArt kind={slide.kind} />
      </Animated.View>

      <Animated.View style={text} className="items-center">
        <Text
          accessibilityRole="header"
          className="font-jakarta-extrabold text-[30px] leading-9 text-ink text-center"
        >
          {slide.title}
        </Text>
        <Text className="mt-3 text-base leading-6 text-center font-jakarta text-muted">
          {slide.body}
        </Text>
      </Animated.View>
    </View>
  );
}
