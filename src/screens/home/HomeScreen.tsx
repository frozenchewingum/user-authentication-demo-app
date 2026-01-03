import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { HomeScreenProps } from "@app-types/types";
import { useAuth } from "@app-context/AuthContext";
import { SafeAreaView } from "react-native-safe-area-context";

const HomeScreen = ({ navigation }: HomeScreenProps) => {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      navigation.replace("SignInScreen");
    } catch (error: any) {}
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.greeting}>
          Hi, {user?.user_metadata?.name || user?.email}!
        </Text>
        <Text style={styles.subtitle}>Welcome to your dashboard</Text>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Account Info</Text>
          <Text style={styles.cardText}>Email: {user?.email}</Text>
          <Text style={styles.cardText}>
            Name: {user?.user_metadata?.name || "-"}
          </Text>
        </View>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 32,
    alignItems: "center",
  },
  greeting: {
    fontSize: 32,
    fontWeight: "700",
    color: "#111827",
  },
  subtitle: {
    fontSize: 16,
    color: "#6B7280",
    marginTop: 4,
    marginBottom: 24,
  },
  card: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
    marginBottom: 40,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
    color: "#111827",
  },
  cardText: {
    fontSize: 14,
    color: "#374151",
    marginBottom: 4,
  },
  logoutButton: {
    backgroundColor: "#2563EB",
    paddingVertical: 14,
    paddingHorizontal: 60,
    borderRadius: 12,
  },
  logoutButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 16,
  },
});
