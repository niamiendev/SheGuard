
import React from "react";
import { View, ViewProps } from "react-native";

type XColProps = ViewProps & {
  gap?: number;
  width?: number | string;
  align?: "flex-start" | "center" | "flex-end" | "stretch";
  justify?: "flex-start" | "center" | "flex-end" | "space-between";
  children: React.ReactNode;
};

export function XCol({
  gap = 8,
  align = "stretch",
  justify = "flex-start",
  width ,

  style,
  children,
  ...props
}: XColProps) {
  return (
    <View
      {...props}
      style={[
        {
          flexDirection: "column",
          alignItems: align,
          justifyContent: justify,
          gap,
          width
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}
