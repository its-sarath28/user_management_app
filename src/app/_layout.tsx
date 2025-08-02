import { Stack } from "expo-router";
import { useEffect } from "react";

import { createAdminUser } from "@/service/auth.service";

export default function RootLayout() {
  useEffect(() => {
    initial();
  }, []);

  const initial = async () => {
    // await createMockUsers();
    await createAdminUser();
  };

  return <Stack screenOptions={{ headerShown: false }} />;
}
