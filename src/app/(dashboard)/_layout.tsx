import { Stack } from "expo-router";
import React from "react";

import { useCurrentUser } from "@/hook/useCurrentUser";

export default function DashboardLayout() {
  const { user, loading } = useCurrentUser();

  if (loading) return null;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" options={{ animation: "fade" }} />

      <Stack.Protected guard={user?.isAdmin || false}>
        <Stack.Screen name="admin/index" options={{ animation: "fade" }} />
      </Stack.Protected>
    </Stack>
  );
}
