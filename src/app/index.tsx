import { useCurrentUser } from "@/hook/useCurrentUser";
import { router } from "expo-router";
import { useEffect } from "react";
import { Text, View } from "react-native";

export default function Index() {
  const { user, loading } = useCurrentUser();

  useEffect(() => {
    const timeoutAndRedirect = async () => {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      if (user) {
        if (user.isAdmin) {
          router.replace("/(dashboard)/admin");
        } else {
          router.replace("/(dashboard)");
        }
      } else {
        router.replace("/(auth)/sign-in");
      }
    };

    if (!loading) {
      timeoutAndRedirect();
    }
  }, [user, loading]);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Splash Screen</Text>
    </View>
  );
}
