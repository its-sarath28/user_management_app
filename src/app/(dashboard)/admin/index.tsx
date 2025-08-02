import { router } from "expo-router";
import { CaretRightIcon } from "phosphor-react-native";
import React from "react";
import { TouchableOpacity } from "react-native";
import { scale, verticalScale } from "react-native-size-matters";

import CurrentUserBox from "@/components/CurrentUserBox";
import CustomText from "@/components/CustomText";
import Header from "@/components/Header";
import IPAndCountry from "@/components/IPAndCountry";
import ScreenWrapper from "@/components/ScreenWrapper";

import { colors, radius, spacingX } from "@/constant/theme";

const AdminDashboard = () => {
  return (
    <ScreenWrapper>
      <Header />

      <IPAndCountry />

      <CurrentUserBox />

      <TouchableOpacity
        onPress={() => router.push("/(dashboard)/admin/users" as any)}
        style={{
          flexDirection: "row",
          alignItems: "center",
          alignSelf: "center",
          marginTop: verticalScale(30),
          backgroundColor: colors.light.NEUTRAL900,
          paddingHorizontal: scale(15),
          paddingVertical: verticalScale(8),
          borderRadius: radius._6,
          gap: spacingX._10,
        }}
      >
        <CustomText size={12} color={colors.light.NEUTRAL100}>
          View all users
        </CustomText>
        <CaretRightIcon
          size={verticalScale(12)}
          color={colors.light.NEUTRAL100}
        />
      </TouchableOpacity>
    </ScreenWrapper>
  );
};

export default AdminDashboard;
