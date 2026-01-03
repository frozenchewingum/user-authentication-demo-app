import React from "react";
import { View, StyleSheet } from "react-native";
import FormInput from "./FormInput";
import type { CustomFormProps } from "@app-types/types";
import StyledButton from "@app-components/StyledButton";
import { useWatch } from "react-hook-form";

const CustomForm = ({
  fields,
  control,
  formState,
  buttonTitle = "Submit",
  loading,
  onSubmit,
}: CustomFormProps) => {

  const isDisabled = !formState.isValid;

  return (
    <View style={styles.container}>
      {fields.map((field) => (
        <FormInput
          key={field.name}
          name={field.name}
          label={field.label}
          placeholder={field.placeholder}
          secureTextEntry={field.secureTextEntry}
          keyboardType={field.keyboardType}
          rules={field.rules}
          control={control}
        />
      ))}

      <View style={styles.buttonWrapper}>
        <StyledButton title={buttonTitle} onPress={onSubmit} disabled={isDisabled} loading={loading} />
      </View>
    </View>
  );
};

export default CustomForm;

const styles = StyleSheet.create({
  container: {
    marginTop: 16,
  },
  buttonWrapper: {
    marginTop: 20,
  },
});
