import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import {
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  TouchableOpacity,
  Text,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SignInScreenProps } from "@app-types/types";
import CustomForm from "@app-components/CustomForm";
import { useAuth } from "@app-context/AuthContext";

const SignInScreen: React.FC<SignInScreenProps> = ({ navigation }) => {
  const { login } = useAuth();

  const schema = yup.object({
    email: yup.string().email().required("Email required"),
    password: yup.string().required("Password required"),
  });

  const { control, handleSubmit } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={80}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          <Text style={{ fontSize: 50 }}>Sign In</Text>

          <CustomForm
            control={control}
            onSubmit={handleSubmit(async (data) => {
              const { email, password } = data;
              await login(email, password);
            })}
            fields={[
              {
                name: "email",
                label: "Email",
                placeholder: "Enter email",
                keyboardType: "email-address",
              },
              {
                name: "password",
                label: "Password",
                placeholder: "Enter password",
                secureTextEntry: true,
              },
            ]}
          />

          <TouchableOpacity
            style={{ paddingTop: 20 }}
            onPress={() => navigation.navigate("SignUpScreen")}
          >
            <Text>Need An Account ?</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SignInScreen;
