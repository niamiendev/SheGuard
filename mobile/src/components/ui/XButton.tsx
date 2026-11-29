
import {
  ActivityIndicator,
  Pressable,
  PressableProps,
  Text,
  ViewStyle
} from "react-native";

type XButtonProps = Omit<PressableProps, "children" | "style"> & {
  title: string;
  onPress: () => void;
  backgroundColor?: string;
  textColor?: string;
  radius?: number;
  height?: number;
  loading?: boolean;
  disabled?: boolean;
  width?: number | string;
  style?: ViewStyle;
};

export function XButton({
  title,
  onPress,
  width = "100%",
  backgroundColor = "#24152F",
  textColor = "#FFFFFF",
  radius = 12,
  height = 50,
  loading = false,
  disabled = false,
  style,
  ...props
}: XButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      {...props}
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => [
        {
          height,
          width,
          backgroundColor,
          borderRadius: radius,
          alignItems: "center",
          justifyContent: "center",
          opacity: isDisabled ? 0.5 : pressed ? 0.8 : 1,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <Text
          style={{
            color: textColor,
            fontSize: 16,
            fontWeight: "500",
          }}
        >
          {title}
        </Text>
      )}
    </Pressable>
  );
}
