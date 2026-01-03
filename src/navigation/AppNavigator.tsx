import React, { useState, useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { RootStackParamList } from "@app-types/types";
import { useAuth } from "@app-context/AuthContext";

import SignInScreen from "@app-screens/auth/SignInScreen";
import SignUpScreen from "@app-screens/auth/SignUpScreen";
import HomeScreen from "@app-screens/home/HomeScreen";
import SplashScreen from "@app-screens/splash/SplashScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  const { user, loading } = useAuth();
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (loading || showSplash) return <SplashScreen />;
  return (
    <NavigationContainer>
      <Stack.Navigator
        id={undefined}
        screenOptions={{ headerShown: false, gestureEnabled: false }}
        initialRouteName={user ? "HomeScreen" : "SignInScreen"}
      >
        {user ? (
          <>
            <Stack.Screen
              name="HomeScreen"
              component={HomeScreen}
              options={{ title: "Home" }}
            ></Stack.Screen>
          </>
        ) : (
          <>
            <Stack.Screen
              name="SplashScreen"
              component={SplashScreen}
            ></Stack.Screen>
            <Stack.Screen
              name="SignInScreen"
              component={SignInScreen}
              options={{ title: "Sign In" }}
            ></Stack.Screen>
            <Stack.Screen
              name="SignUpScreen"
              component={SignUpScreen}
              options={{ title: "Sign Up" }}
            ></Stack.Screen>
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
