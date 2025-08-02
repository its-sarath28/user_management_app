import { Redirect, Stack } from "expo-router";
import React from "react";

import { useCurrentUser } from "@/hook/useCurrentUser";

export default function DashboardLayout() {
  const { user, loading } = useCurrentUser();

  if (loading) return null;

  if (!user) {
    return <Redirect href="/(auth)/sign-in" />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!!user && (!user.isAdmin as boolean)}>
        <Stack.Screen name="index" options={{ animation: "fade" }} />
      </Stack.Protected>

      <Stack.Protected guard={!!user && (user.isAdmin as boolean)}>
        <Stack.Screen name="admin/index" options={{ animation: "fade" }} />
      </Stack.Protected>
    </Stack>
  );
}
