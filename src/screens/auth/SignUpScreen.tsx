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
import { SignUpScreenProps } from "@app-types/types";
import CustomForm from "@app-components/CustomForm";
import { useAuth } from "@app-context/AuthContext";

const SignUpScreen: React.FC<SignUpScreenProps> = ({ navigation }) => {
  const { signup } = useAuth();
  const schema = yup.object({
    name: yup.string().max(50).required("Name required"),
    email: yup.string().email().required("Email required"),
    password: yup.string().required("Password required"),
    confirmPassword: yup
      .string()
      .oneOf([yup.ref("password")], "Passwords must match"),
  });

  const { control, handleSubmit } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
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
          <Text style={{ fontSize: 50 }}>Sign Up</Text>
          <CustomForm
            control={control}
            onSubmit={handleSubmit(async (data) => {
              const { name, email, password } = data;
              await signup(name, email, password);
              console.log(data);
            })}
            fields={[
              {
                name: "email",
                label: "Email",
                placeholder: "Enter email",
                keyboardType: "email-address",
              },
              {
                name: "name",
                label: "Name",
                placeholder: "Enter Name",
                keyboardType: "default",
              },
              {
                name: "password",
                label: "Password",
                placeholder: "Enter password",
                secureTextEntry: true,
              },
              {
                name: "confirmPassword",
                label: "Confirm Password",
                placeholder: "Enter confirm password",
                secureTextEntry: true,
              },
            ]}
          />

          <TouchableOpacity
            style={{ paddingTop: 20 }}
            onPress={() => navigation.navigate("SignInScreen")}
          >
            <Text>Already has an Account ?</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SignUpScreen;
