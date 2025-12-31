import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { User } from "@supabase/supabase-js";
import { RegisterOptions, Control } from 'react-hook-form';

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
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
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
  control: any;
  onSubmit: () => void;
}
