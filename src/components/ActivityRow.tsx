import { Text, View } from "react-native";
import Animated from "react-native-reanimated";
import { Activity } from "../data/mock";
import { useEntering } from "../hooks/useMotion";
import { nairaText } from "../utils/money";

type Props = { item: Activity; index: number };

export default function ActivityRow({ item, index }: Props) {
  const entering = useEntering(300 + index * 70);
  const incoming = item.amount > 0;
  const amount = `${incoming ? "+" : ""}${nairaText(item.amount)}`;

  return (
    <Animated.View
      entering={entering}
      accessible
      accessibilityLabel={`${item.name}, ${item.note}, ${incoming ? "received" : "sent"} ${nairaText(Math.abs(item.amount))}`}
      className="flex-row items-center h-16 gap-3"
    >
      <View
        className={`w-11 h-11 rounded-full items-center justify-center ${
          incoming ? "bg-lime" : "bg-subtle"
        }`}
      >
        <Text
          className={`font-jakarta-bold text-sm ${incoming ? "text-on-lime" : "text-ink"}`}
        >
          {item.initials}
        </Text>
      </View>
      <View className="flex-1">
        <Text className="font-jakarta-bold text-[15px] text-ink">
          {item.name}
        </Text>
        <Text className="text-xs font-jakarta text-muted">{item.note}</Text>
      </View>
      <Text
        className={`font-jakarta-bold text-[15px] ${incoming ? "text-positive" : "text-ink"}`}
      >
        {amount}
      </Text>
    </Animated.View>
  );
}
