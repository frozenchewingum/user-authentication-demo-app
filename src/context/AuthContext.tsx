import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { supabase } from "@app-lib/supabase";
import type { User } from "@supabase/supabase-js";
import type {
  AuthContextType,
  SignInFormData,
  SignUpFormData,
} from "@app-types/types";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

type Props = {
  children: ReactNode;
};

export const AuthProvider = ({ children }: Props) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [authLoading, setAuthLoading] = useState(false);

  useEffect(() => {
    const initSession = async () => {
      const { data } = await supabase.auth.getSession();
      setUser(data.session?.user ?? null);
      setLoading(false);
    };

    initSession();

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null);
      }
    );

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  const login = async (formData: SignInFormData) => {
    setAuthLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword(formData);
      if (error) throw new Error(error.message);
    } finally {
      setAuthLoading(false);
    }
  };

  const signup = async (formData: SignUpFormData) => {
    setAuthLoading(true);
    try {
      const { email, password, name } = formData;
      const { error } = await supabase.auth.signUp({
        email: email,
        password: password,
        options: { data: { name: name } },
      });
      if (error) throw new Error(error.message);
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      throw new Error(error.message);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        authLoading,
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
