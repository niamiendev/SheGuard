
import {
    Text,
    TextInput,
    TextInputProps,
    View,
} from "react-native";

type XInputProps = TextInputProps & {
  label?: string;
  error?: string;
  radius?: number;
};

export function XInput({
  label,
  error,
  radius = 12,
  style,
  ...props
}: XInputProps) {
  return (
    <View style={{ gap: 6 }}>
      {label && (
        <Text style={{ fontSize: 14, fontWeight: "600", color: "#24152F" }}>
          {label}
        </Text>
      )}

      <TextInput
        {...props}
        placeholderTextColor="#999999"
        style={[
          {
            height: 50,
            borderWidth: 1,
            borderColor: error ? "#DC2626" : "#DDDDDD",
            borderRadius: radius,
            paddingHorizontal: 14,
            fontSize: 15,
            color: "#222222",
            backgroundColor: "#FFFFFF",
          },
          style,
        ]}
      />

      {error && (
        <Text style={{ color: "#DC2626", fontSize: 12 }}>
          {error}
        </Text>
      )}
    </View>
  );
}
