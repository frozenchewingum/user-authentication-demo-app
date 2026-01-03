import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  Keyboard,
  GestureResponderEvent,
  ActivityIndicator,
} from "react-native";
import { StyledButtonProps } from "@app-types/types";
const StyledButton = ({
  title,
  onPress,
  disabled = false,
  loading = false,
  type = "primary",
  style,
}: StyledButtonProps) => {
  const onPressHideKeyboard = (event: GestureResponderEvent) => {
    Keyboard.dismiss();
    onPress(event);
  };
  return (
    <TouchableOpacity
      onPress={onPressHideKeyboard}
      disabled={disabled}
      style={[
        styles.button,
        type === "primary" ? styles.primary : styles.secondary,
        disabled && styles.disabled,
        style,
      ]}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator size="small" color="#ffffff" />
      ) : (
        <Text
          style={[
            styles.text,
            disabled && styles.textDisabled,
            type === "secondary" && styles.textSecondary,
          ]}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

export default StyledButton;

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  primary: {
    backgroundColor: "#2563EB",
  },
  secondary: {
    backgroundColor: "#E5E7EB",
  },
  disabled: {
    backgroundColor: "#A1A1AA",
  },
  text: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  textDisabled: {
    color: "#F3F4F6",
  },
  textSecondary: {
    color: "#111827",
  },
});
