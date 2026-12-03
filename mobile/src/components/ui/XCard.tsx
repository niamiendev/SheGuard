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
          width: size,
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
    elevation: 4,
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
});
