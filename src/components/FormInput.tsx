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
import { Ionicons } from '@expo/vector-icons';

const FormInput: React.FC<FormInputProps> = ({
  name,
  label,
  placeholder,
  control,
  rules,
  secureTextEntry = false,
  keyboardType = "default",
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(!secureTextEntry);

  const togglePasswordVisibility = () => setIsPasswordVisible((prev) => !prev);

  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({
        field: { value, onChange, onBlur },
        fieldState: { error },
      }) => (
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
              style={[styles.input, error && styles.errorBorder]}
            />
            {secureTextEntry && (
              <TouchableOpacity
                onPress={togglePasswordVisibility}
                style={styles.iconButton}
              >
            <Ionicons
                  name={isPasswordVisible ? 'eye-off' : 'eye'}
                  size={20}
                  color="gray"
                />
              </TouchableOpacity>
            )}
          </View>

          {error && <Text style={styles.error}>{error.message}</Text>}
        </View>
      )}
    />
  );
};

export default FormInput;

const styles = StyleSheet.create({
  container: { marginBottom: 16 },
  label: { marginBottom: 4, fontSize: 14, color: "#333" },
  inputWrapper: { position: "relative" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 6,
    paddingRight: 40,
  },
  iconButton: { position: "absolute", right: 10, top: 12 },
  errorBorder: { borderColor: "red" },
  error: { color: "red", fontSize: 12, marginTop: 4 },
});
