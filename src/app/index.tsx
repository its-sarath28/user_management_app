import { Redirect } from "expo-router";
import { useEffect, useState } from "react";
import { View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

import CustomText from "@/components/CustomText";

import { useCurrentUser } from "@/hook/useCurrentUser";

export default function Index() {
  const { user, loading } = useCurrentUser();
  const [redirectTo, setRedirectTo] = useState<
    "/(dashboard)/admin" | "/(dashboard)" | "/(auth)/sign-in" | null
  >(null);

  useEffect(() => {
    if (!loading) {
      console.log({ user });
      const timer = setTimeout(() => {
        if (user) {
          if (user.isAdmin) {
            setRedirectTo("/(dashboard)/admin");
          } else {
            setRedirectTo("/(dashboard)");
          }
        } else {
          setRedirectTo("/(auth)/sign-in");
        }
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [user, loading]);

  if (redirectTo) {
    return <Redirect href={redirectTo} />;
  }

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Animated.View
        entering={FadeInDown.duration(800).springify().damping(12)}
      >
        <CustomText size={20} fontWeight={800}>
          User
        </CustomText>
      </Animated.View>

      <Animated.View
        entering={FadeInDown.duration(800).delay(800).springify().damping(12)}
      >
        <CustomText size={20} fontWeight={800}>
          Management
        </CustomText>
      </Animated.View>
    </View>
  );
}
