import React from 'react';
import { View, Button } from 'react-native';
import FormInput from './FormInput';
import type { CustomFormProps } from '@app-types/types';

export default function CustomForm({
  fields,
  control,
  onSubmit,
}: CustomFormProps) {
  return (
    <View>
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

      <Button title="Submit" onPress={onSubmit} />
    </View>
  );
}
