import { useCurrentUser } from "@/hook/useCurrentUser";
import { Redirect, Stack } from "expo-router";
import React from "react";

export default function AuthLayout() {
  const { user } = useCurrentUser();

  console.log({ user });

  if (user && user?.isAdmin) {
    <Redirect href={"/(dashboard)/admin"} />;
  } else if (user && !user?.isAdmin) {
    <Redirect href={"/(dashboard)"} />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="sign-up"
        options={{ animation: "slide_from_right" }}
      />
      <Stack.Screen name="sign-in" options={{ animation: "slide_from_left" }} />
    </Stack>
  );
}
