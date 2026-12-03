import React from "react";
import {
  StyleSheet,
  View,
  ViewProps,
  ViewStyle,
} from "react-native";

type XCardProps = ViewProps & {
  children: React.ReactNode;
  padding?: number;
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
  padding = 16,
  radius = 16,
  backgroundColor = "#FFFFFF",
  shadow = true,
  borderColor = "transparent",
  borderWidth = 0,
  size = 42,
  style,
  ...props
}: XCardProps) {
  return (
    <View
      {...props}
      style={[
        styles.card,
        {
          padding,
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
