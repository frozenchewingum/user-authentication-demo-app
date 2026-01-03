import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Controller } from "react-hook-form";
import type { FormInputProps } from "@app-types/types";
import { Ionicons } from "@expo/vector-icons";

const FormInput = ({
  name,
  label,
  placeholder,
  control,
  rules,
  secureTextEntry = false,
  keyboardType = "default",
}: FormInputProps) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(!secureTextEntry);

  const togglePasswordVisibility = () => setIsPasswordVisible((prev) => !prev);

  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({
        field: { value, onChange, onBlur },
        fieldState: { error, invalid, isTouched },
      }) => {
        const showSuccess = isTouched && !invalid && value !== '';
        return (
          <View style={styles.container}>
            {label && <Text style={styles.label}>{label}</Text>}

            <View style={styles.inputWrapper}>
              <TextInput
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                placeholder={placeholder}
                secureTextEntry={secureTextEntry && !isPasswordVisible}
                keyboardType={keyboardType}
                autoCapitalize="none"
                style={[styles.input, error && styles.inputError]}
              />
              {secureTextEntry && (
                <TouchableOpacity
                  onPress={togglePasswordVisibility}
                  style={styles.icon}
                >
                  <Ionicons
                    name={isPasswordVisible ? "eye-off" : "eye"}
                    size={20}
                    color="gray"
                  />
                </TouchableOpacity>
              )}
            </View>

            {showSuccess && (
              <Ionicons
                name="checkmark-circle"
                size={20}
                color="green"
                style={styles.success}
              />
            )}
            {error && <Text style={styles.error}>{error.message}</Text>}
          </View>
        );
      }}
    />
  );
};

export default FormInput;

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    marginBottom: 4,
    fontWeight: "500",
  },
  inputWrapper: {
    position: "relative",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    paddingRight: 40,
    color: "#000"
  },
  inputError: {
    borderColor: "red",
  },
  icon: {
    position: "absolute",
    right: 10,
    top: 12,
  },
  success: {
    color: "green",
    marginTop: 4,
    fontSize: 14,
    display: "flex",
    alignSelf: "flex-end",
  },
  error: {
    color: "red",
    marginTop: 4,
    fontSize: 12,
  },
});
