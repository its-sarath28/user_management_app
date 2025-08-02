import { Stack } from "expo-router";
import React from "react";
import { ActivityIndicator, View } from "react-native";

import { useCurrentUser } from "@/hook/useCurrentUser";

export default function DashboardLayout() {
  const { user, loading } = useCurrentUser();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" options={{ animation: "fade" }} />

      <Stack.Protected guard={user?.isAdmin || false}>
        <Stack.Screen name="admin/index" options={{ animation: "fade" }} />
        <Stack.Screen
          name="admin/users/index"
          options={{ animation: "slide_from_right" }}
        />
      </Stack.Protected>
    </Stack>
  );
}
