import React from "react";
import { View, ViewProps } from "react-native";

type XRowProps = ViewProps & {
  gap?: number;
  align?: "flex-start" | "center" | "flex-end";
  justify?: "flex-start" | "center" | "flex-end" | "space-between" | "space-around";
  children: React.ReactNode;
};

export function XRow({
  gap = 8,
  align = "center",
  justify = "flex-start",
  style,
  children,
  ...props
}: XRowProps) {
  return (
    <View
      {...props}
      style={[
        {
          flexDirection: "row",
          alignItems: align,
          justifyContent: justify,
          gap,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}
