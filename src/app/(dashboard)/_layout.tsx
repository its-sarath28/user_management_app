import { Stack } from "expo-router";
import React from "react";

export default function DashboardLayout() {
  const isAdmin = true;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" options={{ animation: "fade" }} />

      <Stack.Protected guard={isAdmin}>
        <Stack.Screen name="admin/index" options={{ animation: "fade" }} />
        <Stack.Screen
          name="admin/users/index"
          options={{ animation: "slide_from_right" }}
        />
      </Stack.Protected>
    </Stack>
  );
}
