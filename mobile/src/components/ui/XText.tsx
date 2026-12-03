
import React from "react";
import { Text, TextProps, TextStyle } from "react-native";

type XTextProps = TextProps & {
  size?: number;
  weight?: TextStyle["fontWeight"];
  align?: TextStyle["textAlign"];
  width?: number | string;
  radius?: number;
  backgroundColor?: string;
  color?: string;
  children: React.ReactNode;
};

export function XText({
  size = 14,
  weight = "400",
  color = "#222222",
  backgroundColor = "transparent",
  align = 'left',
  radius = 0,
  width,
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
          borderRadius: radius,
          width:width,
          backgroundColor,
          textAlign: align
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}
