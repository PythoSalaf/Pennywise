import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ThemedStatusBar from "./ThemedStatusBar";

export default function ComingSoon({ title }: { title: string }) {
  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-app">
      <ThemedStatusBar />
      <View className="items-center justify-center flex-1 px-8">
        <Text className="mb-4 text-5xl">{"\uD83D\uDEA7"}</Text>
        <Text
          accessibilityRole="header"
          className="text-2xl font-jakarta-extrabold text-ink"
        >
          {title}
        </Text>
        <Text className="mt-2 text-base text-center font-jakarta text-muted">
          This screen arrives in a later day of the build.
        </Text>
      </View>
    </SafeAreaView>
  );
}
