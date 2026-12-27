import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useRef, useState } from "react";
import { Pressable, Text, View, useWindowDimensions } from "react-native";
import Animated, {
  interpolateColor,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import OnboardingSlide from "../components/OnboardingSlide";
import PaginationDots from "../components/PaginationDots";
import { SLIDES } from "../data/onboarding";
import { useDarkScope } from "../hooks/useDarkScope";
import { useHaptics } from "../hooks/useHaptics";
import { useSettings } from "../store/useSettings";

export default function Onboarding() {
  const { width } = useWindowDimensions();
  const router = useRouter();
  const darkScope = useDarkScope();
  const { tap } = useHaptics();
  const finishOnboarding = useSettings((s) => s.finishOnboarding);

  const x = useSharedValue(0);
  const press = useSharedValue(1);
  const listRef = useRef<Animated.FlatList<(typeof SLIDES)[number]>>(null);
  const [index, setIndex] = useState(0);
  const last = index === SLIDES.length - 1;

  // Built outside the worklet, since a worklet can't run array callbacks
  const inputRange = SLIDES.map((_, i) => i * width);
  const colors = SLIDES.map((s) => s.bg);

  const onScroll = useAnimatedScrollHandler((e) => {
    x.value = e.contentOffset.x;
  });

  const bg = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(x.value, inputRange, colors),
  }));

  const button = useAnimatedStyle(() => ({
    transform: [{ scale: press.value }],
  }));

  const done = () => {
    finishOnboarding();
    router.replace("/home");
  };

  const next = () => {
    tap();
    if (last) {
      done();
      return;
    }
    listRef.current?.scrollToIndex({ index: index + 1 });
  };

  return (
    <View style={darkScope} className="flex-1">
      <StatusBar style="light" />
      <Animated.View style={bg} className="flex-1">
        <SafeAreaView className="flex-1">
          <View className="items-end justify-center h-12 px-6">
            {!last && (
              <Pressable
                onPress={() => {
                  tap();
                  done();
                }}
                hitSlop={12}
                accessibilityRole="button"
                accessibilityLabel="Skip introduction"
                className="min-h-[44px] justify-center"
              >
                <Text className="text-base font-jakarta-semibold text-muted">
                  Skip
                </Text>
              </Pressable>
            )}
          </View>

          <Animated.FlatList
            ref={listRef}
            data={SLIDES}
            keyExtractor={(s) => s.id}
            renderItem={({ item, index: i }) => (
              <OnboardingSlide slide={item} index={i} x={x} />
            )}
            horizontal
            pagingEnabled
            bounces={false}
            showsHorizontalScrollIndicator={false}
            onScroll={onScroll}
            scrollEventThrottle={16}
            getItemLayout={(_, i) => ({
              length: width,
              offset: width * i,
              index: i,
            })}
            onMomentumScrollEnd={(e) =>
              setIndex(Math.round(e.nativeEvent.contentOffset.x / width))
            }
          />

          <View className="gap-6 px-8 pb-8">
            <PaginationDots count={SLIDES.length} x={x} width={width} />
            <Pressable
              onPress={next}
              onPressIn={() => (press.value = withSpring(0.97))}
              onPressOut={() => (press.value = withSpring(1))}
              accessibilityRole="button"
              accessibilityLabel={last ? "Get started" : "Next"}
            >
              <Animated.View
                style={button}
                className="items-center justify-center rounded-full h-14 bg-lime"
              >
                <Text className="text-base font-jakarta-extrabold text-on-lime">
                  {last ? "Get started" : "Next"}
                </Text>
              </Animated.View>
            </Pressable>
          </View>
        </SafeAreaView>
      </Animated.View>
    </View>
  );
}
