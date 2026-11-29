
import React from "react";
import { Text, TextProps, TextStyle } from "react-native";

type XTextProps = TextProps & {
  size?: number;
  weight?: TextStyle["fontWeight"];
  align?: TextStyle["textAlign"];
  color?: string;
  children: React.ReactNode;
};

export function XText({
  size = 14,
  weight = "400",
  color = "#222222",
  align = 'left',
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
          alignItems:"center"
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}
