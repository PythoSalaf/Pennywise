import { Pressable, Text, View } from "react-native";
import { ACTIVITY } from "../data/mock";
import ActivityRow from "./ActivityRow";

export default function ActivityList() {
  return (
    <View>
      <View className="flex-row items-center justify-between mb-1.5">
        <Text
          accessibilityRole="header"
          className="font-jakarta-bold text-[17px] text-ink"
        >
          Recent activity
        </Text>
        <Pressable accessibilityRole="button" hitSlop={12}>
          <Text className="font-jakarta-semibold text-[13px] text-primary-text">
            See all
          </Text>
        </Pressable>
      </View>
      {ACTIVITY.map((item, i) => (
        <ActivityRow key={item.id} item={item} index={i} />
      ))}
    </View>
  );
}
