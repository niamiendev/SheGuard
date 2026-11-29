
import React from "react";
import { Text, TextProps, TextStyle } from "react-native";

type XTextProps = TextProps & {
  size?: number;
  weight?: TextStyle["fontWeight"];
  color?: string;
  children: React.ReactNode;
};

export function XText({
  size = 14,
  weight = "400",
  color = "#222222",
  style,
  children,
  ...props
}: XTextProps) {
  return (
    <Text
      {...props}
      style={[
        {
          fontSize: size,
          fontWeight: weight,
          color,
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}
