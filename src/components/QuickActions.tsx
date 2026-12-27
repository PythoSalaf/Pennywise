import { View } from "react-native";
import ActionButton from "./ActionButton";

export default function QuickActions() {
  return (
    <View className="flex-row">
      <ActionButton icon="arrow-up" label="Send" index={0} primary />
      <ActionButton icon="arrow-down" label="Receive" index={1} />
      <ActionButton icon="add" label="Top up" index={2} />
      <ActionButton icon="grid-outline" label="More" index={3} />
    </View>
  );
}
