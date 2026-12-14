import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { colors } from "../theme/theme";

export default function CustomButton({
  title,
  onPress,
  disabled,
  variant = "primary",
  style,
}) {
  // Disabled jika disabled=true ATAU variant='disabled'
  const isDisabled = variant === "disabled" || disabled;
  const isOutline = variant === "outline" && !isDisabled;

  return (
    <TouchableOpacity
      style={[
        styles.button,
        // Keutamaan gaya: disabled > outline > primary
        isDisabled
          ? styles.disabledBtn
          : isOutline
            ? styles.outlineBtn
            : styles.primaryBtn,
        style,
      ]}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.8}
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
    minHeight: 52,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 26, // bentuk pil
    alignItems: "center",
    justifyContent: "center",
  },
  primaryBtn: { backgroundColor: colors.primary },
  outlineBtn: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  disabledBtn: { backgroundColor: colors.disabled },
  text: {
    color: colors.white,
    fontWeight: "700",
    fontSize: 16,
    letterSpacing: 0.3,
  },
  outlineText: { color: colors.primaryDark },
});
