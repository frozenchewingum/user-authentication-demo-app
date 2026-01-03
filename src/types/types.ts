import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { User } from "@supabase/supabase-js";
import { RegisterOptions, Control } from 'react-hook-form';
import { GestureResponderEvent } from "react-native";

export type RootStackParamList = {
SplashScreen: undefined;
  HomeScreen: undefined;
  SignInScreen: undefined;
  SignUpScreen: undefined;
};

export type HomeScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, "HomeScreen">;
};

export type SignInScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, "SignInScreen">;
};
export type SignUpScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, "SignUpScreen">;
};

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  authLoading: boolean;
  login: (formData: SignInFormData) => Promise<void>;
  signup: (formData: SignUpFormData) => Promise<void>;
  logout: () => Promise<void>;
}

export interface SignInFormData {
  email: string;
  password: string;
}

export interface SignUpFormData extends SignInFormData {
  name: string;
  confirmPassword: string;
}

export interface FormInputProps {
  name: string;
  label: string;
  placeholder?: string;
  control: Control<any>;
  rules?: RegisterOptions;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
}

interface FieldConfig {
  name: string;
  label: string;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  rules?: object;
}

export interface CustomFormProps {
  fields: FieldConfig[];
  formState: any;
  control: any;
  buttonTitle?: string;
  loading?: boolean;
  onSubmit: () => void;
}

export interface StyledButtonProps {
  title: string;
  onPress: (event: GestureResponderEvent) => void;
  disabled?: boolean;
  loading?: boolean;
  type?: "primary" | "secondary";
  style?: object;
};
