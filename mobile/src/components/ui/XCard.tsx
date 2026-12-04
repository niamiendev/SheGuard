import React from "react";
import {
  StyleSheet,
  View,
  ViewProps,
  ViewStyle,
} from "react-native";

type XCardProps = ViewProps & {
  children: React.ReactNode;
  paddingHorizontal?: number;
  paddingVertical?: number;
  radius?: number;
  backgroundColor?: string;
  shadow?: boolean;
  borderColor?: string;
  borderWidth?: number;
  size?: number | string;
  width?: number | string;
  style?: ViewStyle;
};

export function XCard({
  children,
  paddingHorizontal = 16,
  paddingVertical = 16,
  radius = 16,
  backgroundColor = "#FFFFFF",
  shadow = true,
  borderColor = "transparent",
  borderWidth = 0,
  size,
  width,
  style,
  ...props
}: XCardProps) {
  return (
    <View
      {...props}
      style={[
        styles.card,
        {
          paddingHorizontal,
          paddingVertical,
          borderRadius: radius,
          backgroundColor,
          borderColor,
          borderWidth,
          width: width || size,
          height: size,
          ...(shadow ? styles.shadow : {}),
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    //width: "100%",
    overflow: "hidden",
  },

  shadow: {
    elevation: 2,
    shadowColor: "#1b1b1b",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },
});
