import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { HomeScreenProps } from "@app-types/types";
import { useAuth } from "@app-context/AuthContext";
import { SafeAreaView } from "react-native-safe-area-context";

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const { user, logout } = useAuth();
  return (
    <SafeAreaView>
      <View>
        <Text> Hi! {user?.email} </Text>
        <TouchableOpacity onPress={logout}>
            <Text>
                Logout
            </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;
