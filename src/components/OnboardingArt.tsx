import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect } from "react";
import { Text, View } from "react-native";
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import { SlideKind } from "../data/onboarding";
import { useMotion } from "../hooks/useMotion";
import { BRAND_GRADIENT } from "../theme/palette";

// A gentle up-and-down float that stops when motion is reduced
function useFloat(delay = 0, amplitude = 10, duration = 2400) {
  const { reduced } = useMotion();
  const p = useSharedValue(0.5);

  useEffect(() => {
    if (reduced) {
      p.value = 0.5;
      return;
    }
    p.value = 0;
    p.value = withDelay(
      delay,
      withRepeat(
        withTiming(1, { duration, easing: Easing.inOut(Easing.sin) }),
        -1,
        true,
      ),
    );
  }, [reduced]);

  return useAnimatedStyle(() => ({
    transform: [
      { translateY: interpolate(p.value, [0, 1], [-amplitude, amplitude]) },
    ],
  }));
}

function Glow() {
  return (
    <>
      <View className="absolute w-[270px] h-[270px] rounded-full bg-primary/20" />
      <View className="absolute w-[190px] h-[190px] rounded-full bg-primary/25" />
    </>
  );
}

function CardsArt() {
  const back = useFloat(0, 8);
  const front = useFloat(500, 12, 2800);
  const coin = useFloat(900, 14, 2200);

  return (
    <View className="w-[300px] h-[300px] items-center justify-center">
      <Glow />

      <Animated.View style={back} className="absolute left-[30px] top-[56px]">
        <View
          style={{ transform: [{ rotate: "-12deg" }] }}
          className="w-[200px] h-[126px] rounded-3xl bg-lime"
        />
      </Animated.View>

      <Animated.View style={front} className="absolute left-[62px] top-[104px]">
        <View
          style={{ transform: [{ rotate: "7deg" }] }}
          className="w-[210px] h-[132px] rounded-3xl overflow-hidden"
        >
          <LinearGradient
            colors={BRAND_GRADIENT}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ flex: 1, padding: 18, justifyContent: "space-between" }}
          >
            <Text className="text-sm text-white font-jakarta-bold">
              Pocketwise
            </Text>
            <Text className="text-lg tracking-widest text-white font-jakarta-bold">
              {"\u2022\u2022\u2022\u2022  4821"}
            </Text>
          </LinearGradient>
        </View>
      </Animated.View>

      <Animated.View style={coin} className="absolute right-[26px] top-[34px]">
        <View className="items-center justify-center w-16 h-16 rounded-full bg-lime">
          <Text className="font-jakarta-extrabold text-[28px] text-on-lime">
            {"\u20A6"}
          </Text>
        </View>
      </Animated.View>
    </View>
  );
}

function SendArt() {
  const plane = useFloat(0, 10);
  const pill = useFloat(600, 12, 2600);
  const note = useFloat(1100, 8, 3000);

  return (
    <View className="w-[300px] h-[300px] items-center justify-center">
      <Glow />

      <View className="absolute left-[36px] bottom-[70px] w-3.5 h-3.5 rounded-full bg-lime" />
      <View className="absolute left-[58px] bottom-[96px] w-2.5 h-2.5 rounded-full bg-lime/70" />
      <View className="absolute left-[78px] bottom-[120px] w-1.5 h-1.5 rounded-full bg-lime/40" />

      <Animated.View style={plane}>
        <View className="w-[150px] h-[150px] rounded-full overflow-hidden">
          <LinearGradient
            colors={BRAND_GRADIENT}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ flex: 1, alignItems: "center", justifyContent: "center" }}
          >
            <View style={{ transform: [{ rotate: "-20deg" }] }}>
              <Ionicons name="paper-plane" size={68} color="#FFFFFF" />
            </View>
          </LinearGradient>
        </View>
      </Animated.View>

      <Animated.View style={pill} className="absolute right-[4px] top-[42px]">
        <View className="flex-row items-center gap-2 px-4 py-2 border rounded-full bg-card border-line">
          <View className="w-[22px] h-[22px] rounded-full bg-lime items-center justify-center">
            <Ionicons name="checkmark" size={14} color="#0A1230" />
          </View>
          <Text className="text-sm font-jakarta-bold text-ink">
            {"\u20A625,000"}
          </Text>
        </View>
      </Animated.View>

      <Animated.View style={note} className="absolute left-[6px] bottom-[30px]">
        <View className="rounded-2xl bg-card border border-line px-3.5 py-2">
          <Text className="text-xs font-jakarta-semibold text-muted">
            Sent to Chidi
          </Text>
        </View>
      </Animated.View>
    </View>
  );
}

function SecureArt() {
  const shield = useFloat(0, 9);
  const lock = useFloat(500, 12, 2600);
  const finger = useFloat(900, 10, 2300);
  const alert = useFloat(1300, 8, 3000);

  return (
    <View className="w-[300px] h-[300px] items-center justify-center">
      <Glow />

      <Animated.View style={shield}>
        <View className="w-[150px] h-[150px] rounded-[44px] overflow-hidden">
          <LinearGradient
            colors={BRAND_GRADIENT}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ flex: 1, alignItems: "center", justifyContent: "center" }}
          >
            <Ionicons name="shield-checkmark" size={80} color="#FFFFFF" />
          </LinearGradient>
        </View>
      </Animated.View>

      <Animated.View style={lock} className="absolute left-[18px] top-[40px]">
        <View className="items-center justify-center border rounded-full w-14 h-14 bg-card border-line">
          <Ionicons name="lock-closed" size={24} color="#C6FF3D" />
        </View>
      </Animated.View>

      <Animated.View
        style={finger}
        className="absolute right-[24px] bottom-[58px]"
      >
        <View className="w-[60px] h-[60px] rounded-full bg-lime items-center justify-center">
          <Ionicons name="finger-print" size={30} color="#0A1230" />
        </View>
      </Animated.View>

      <Animated.View
        style={alert}
        className="absolute left-[4px] bottom-[28px]"
      >
        <View className="flex-row items-center gap-2 px-3 py-2 border rounded-2xl bg-card border-line">
          <Ionicons name="notifications" size={14} color="#C6FF3D" />
          <Text className="text-xs font-jakarta-semibold text-muted">
            Sign-in blocked
          </Text>
        </View>
      </Animated.View>
    </View>
  );
}

export default function OnboardingArt({ kind }: { kind: SlideKind }) {
  return (
    <View
      importantForAccessibility="no-hide-descendants"
      accessibilityElementsHidden
    >
      {kind === "cards" && <CardsArt />}
      {kind === "send" && <SendArt />}
      {kind === "secure" && <SecureArt />}
    </View>
  );
}
