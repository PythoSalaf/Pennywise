import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import Animated from "react-native-reanimated";
import { useCountUp } from "../hooks/useCountUp";
import { useHaptics } from "../hooks/useHaptics";
import { useEntering, useMotion } from "../hooks/useMotion";
import { BRAND_GRADIENT } from "../theme/palette";
import { nairaText } from "../utils/money";
import FlipAmount from "./FlipAmount";

type Props = { balance: number; weekChange: number };

export default function BalanceCard({ balance, weekChange }: Props) {
  const { reduced } = useMotion();
  const { tap } = useHaptics();
  const entering = useEntering();
  const [hidden, setHidden] = useState(false);
  const shown = useCountUp(balance, 1000, !reduced);

  return (
    <Animated.View entering={entering}>
      <View className="overflow-hidden rounded-[28px]">
        <LinearGradient
          colors={BRAND_GRADIENT}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            padding: 22,
            minHeight: 196,
            justifyContent: "space-between",
          }}
        >
          <View className="absolute w-48 h-48 rounded-full -top-14 -right-12 bg-white/10" />
          <View className="absolute w-40 h-40 rounded-full -bottom-20 right-8 bg-lime/20" />

          <View className="flex-row items-center justify-between">
            <Text className="text-sm text-white font-jakarta-semibold">
              Total balance
            </Text>
            <Pressable
              onPress={() => {
                tap();
                setHidden(!hidden);
              }}
              accessibilityRole="button"
              accessibilityLabel={hidden ? "Show balance" : "Hide balance"}
              className="w-11 h-11 -mt-2.5 -mr-2.5 items-center justify-center"
            >
              <Ionicons
                name={hidden ? "eye-off-outline" : "eye-outline"}
                size={22}
                color="#FFFFFF"
              />
            </Pressable>
          </View>

          <View>
            <FlipAmount kobo={shown} hidden={hidden} total={balance} />
            <View className="self-start mt-2.5 rounded-full bg-lime px-3 py-1.5">
              <Text className="text-xs font-jakarta-extrabold text-on-lime">
                {hidden
                  ? "\u2022\u2022\u2022\u2022 this week"
                  : `+${nairaText(weekChange)} this week`}
              </Text>
            </View>
          </View>
        </LinearGradient>
      </View>
    </Animated.View>
  );
}
