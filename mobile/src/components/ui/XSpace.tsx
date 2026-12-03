
import { View } from "react-native";

type XSpaceProps = {
  size?: number;
  direction?: "horizontal" | "vertical";
};

export function XSpace({
  size = 16,
  direction = "vertical",
}: XSpaceProps) {
  return (
    <View
      style={{
        width: direction === "horizontal" ? size : undefined,
        height: direction === "vertical" ? size : undefined,
      }}
    />
  );
}
