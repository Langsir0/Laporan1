import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

export default function CustomButton({
  title,
  onPress,
  disabled,
  variant = "primary",
  style,
}) {
  // Butang dianggap tidak aktif jika disabled=true ATAU variant='disabled'
  const isDisabled = variant === "disabled" || disabled;
  const isOutline = variant === "outline" && !isDisabled;

  return (
    <TouchableOpacity
      style={[
        styles.button,

        // Pilih gaya mengikut keadaan: disabled > outline > primary
        isDisabled
          ? styles.disabledBtn
          : isOutline
            ? styles.outlineBtn
            : styles.primaryBtn,
        style,
      ]}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled }}
    >
      <Text style={[styles.text, isOutline && styles.outlineText]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 44, // Saiz sentuhan minimum (prinsip UI)
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryBtn: { backgroundColor: "#D14D72" },
  outlineBtn: {
    backgroundColor: "transparent",
    borderWidth: 1.5,
    borderColor: "#D14D72",
  },
  disabledBtn: { backgroundColor: "#CCCCCC" },
  text: { color: "#FFFFFF", fontWeight: "bold", fontSize: 16 },
  outlineText: { color: "#A8294F" },
});
