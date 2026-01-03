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
  View,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SignUpScreenProps, SignUpFormData } from "@app-types/types";
import CustomForm from "@app-components/CustomForm";
import { useAuth } from "@app-context/AuthContext";
import Toast from "react-native-root-toast";

const SignUpScreen = ({ navigation }: SignUpScreenProps) => {
  const { signup } = useAuth();

  const schema = yup.object({
    name: yup
      .string()
      .required("Name is required")
      .max(50, "Name must be at most 50 characters"),
    email: yup
      .string()
      .required("Email is required")
      .matches(
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Invalid email format"
      ),
    password: yup
      .string()
      .required("Password is required")
      .min(8, "Password must be at least 8 characters")
      .matches(/[A-Z]/, "At least one uppercase letter")
      .matches(/[a-z]/, "At least one lowercase letter")
      .matches(/\d/, "At least one number")
      .matches(/[@$!%*?&#]/, "At least one special character"),
    confirmPassword: yup
      .string()
      .required("Please confirm your password")
      .oneOf([yup.ref("password")], "Passwords do not match"),
  });

  const { control, handleSubmit, formState } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    mode: "onChange",
    reValidateMode: "onChange",
  });

  const handleSignUp = async (data: SignUpFormData) => {
    try {
      await signup(data);
      Toast.show("Sign up Successful!", {
        duration: Toast.durations.SHORT,
        position: Toast.positions.BOTTOM,
      });
    } catch (error: any) {
      Toast.show(error?.message || "Sign up Failed", {
        duration: Toast.durations.LONG,
        position: Toast.positions.BOTTOM,
      });
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>Sign up to get started</Text>
          </View>

          <View style={styles.card}>
            <CustomForm
              control={control}
              formState={formState}
              onSubmit={handleSubmit(handleSignUp)}
              fields={[
                {
                  name: "email",
                  label: "Email",
                  placeholder: "name@example.com",
                  keyboardType: "email-address",
                },
                {
                  name: "name",
                  label: "Name",
                  placeholder: "Your full name",
                },
                {
                  name: "password",
                  label: "Password",
                  placeholder: "Enter your password",
                  secureTextEntry: true,
                },
                {
                  name: "confirmPassword",
                  label: "Confirm Password",
                  placeholder: "Re-enter your password",
                  secureTextEntry: true,
                },
              ]}
            />
          </View>

          <TouchableOpacity
            style={styles.footer}
            onPress={() => navigation.navigate("SignInScreen")}
          >
            <Text style={styles.footerText}>
              Already have an account? <Text style={styles.link}>Sign In</Text>
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SignUpScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 24,
  },
  header: {
    marginBottom: 32,
  },
  title: {
    fontSize: 36,
    fontWeight: "700",
    color: "#111827",
  },
  subtitle: {
    marginTop: 8,
    fontSize: 16,
    color: "#6B7280",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  footer: {
    marginTop: 24,
    alignItems: "center",
  },
  footerText: {
    fontSize: 14,
    color: "#6B7280",
  },
  link: {
    color: "#2563EB",
    fontWeight: "600",
  },
});
