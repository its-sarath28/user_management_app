import React from "react";
import { TouchableOpacity, View } from "react-native";
import { scale, verticalScale } from "react-native-size-matters";

import CustomText from "./CustomText";

import { useCurrentUser } from "@/hook/useCurrentUser";

import { colors, radius, spacingY } from "@/constant/theme";
import { logoutUser } from "@/service/auth.service";
import { router } from "expo-router";
import { SignOutIcon } from "phosphor-react-native";

const Header = () => {
  const { user } = useCurrentUser();

  const handleLogout = async () => {
    logoutUser();
    router.replace("/(auth)/sign-in");
  };

  return (
    <View
      style={{
        marginHorizontal: scale(20),
        marginTop: verticalScale(20),
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <View style={{ gap: spacingY._3 }}>
        <CustomText size={10} fontWeight="800">
          WELCOME
        </CustomText>
        <CustomText size={14}>{user?.fullName}</CustomText>
      </View>

      <TouchableOpacity
        onPress={handleLogout}
        style={{
          backgroundColor: colors.light.NEUTRAL300,
          paddingVertical: scale(10),
          paddingHorizontal: scale(15),
          borderRadius: radius._6,
        }}
      >
        <SignOutIcon size={verticalScale(15)} />
      </TouchableOpacity>
    </View>
  );
};

export default Header;
