import { Ionicons } from "@expo/vector-icons";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ActivityList from "../components/ActivityList";
import BalanceCard from "../components/BalanceCard";
import QuickActions from "../components/QuickActions";
import ThemedStatusBar from "../components/ThemedStatusBar";
import { BALANCE, WEEK_CHANGE } from "../data/mock";
import { useHaptics } from "../hooks/useHaptics";
import { useThemeColors } from "../hooks/useThemeColors";
import { useSettings } from "../store/useSettings";

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

export default function Home() {
  const c = useThemeColors();
  const { tap } = useHaptics();
  const setThemeMode = useSettings((s) => s.setThemeMode);
  const dark = c.scheme === "dark";

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-app">
      <ThemedStatusBar />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 22, paddingBottom: 32, gap: 22 }}
      >
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center gap-3">
            <View className="items-center justify-center rounded-full w-11 h-11 bg-lime">
              <Text className="font-jakarta-extrabold text-on-lime">T</Text>
            </View>
            <View>
              <Text className="font-jakarta text-[13px] text-muted">
                {greeting()}
              </Text>
              <Text
                accessibilityRole="header"
                className="text-lg font-jakarta-bold text-ink"
              >
                Taoheed
              </Text>
            </View>
          </View>

          <View className="flex-row gap-2">
            <Pressable
              onPress={() => {
                tap();
                setThemeMode(dark ? "light" : "dark");
              }}
              accessibilityRole="button"
              accessibilityLabel={
                dark ? "Switch to light mode" : "Switch to dark mode"
              }
              className="items-center justify-center border rounded-full w-11 h-11 bg-card border-line"
            >
              <Ionicons
                name={dark ? "sunny-outline" : "moon-outline"}
                size={20}
                color={c.ink}
              />
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Notifications"
              className="items-center justify-center border rounded-full w-11 h-11 bg-card border-line"
            >
              <Ionicons name="notifications-outline" size={20} color={c.ink} />
            </Pressable>
          </View>
        </View>

        <BalanceCard balance={BALANCE} weekChange={WEEK_CHANGE} />
        <QuickActions />
        <ActivityList />
      </ScrollView>
    </SafeAreaView>
  );
}
