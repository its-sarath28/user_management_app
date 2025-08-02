import React from "react";
import { View } from "react-native";
import { scale, verticalScale } from "react-native-size-matters";

import CustomText from "./CustomText";

import { useCurrentUser } from "@/hook/useCurrentUser";

import { colors, radius, spacingY } from "@/constant/theme";

const CurrentUserBox = () => {
  const { user } = useCurrentUser();

  return (
    <View
      style={{
        marginTop: verticalScale(20),
        marginHorizontal: scale(20),
        borderWidth: 1,
        borderColor: colors.light.NEUTRAL400,
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(10),
        borderRadius: radius._6,
        gap: spacingY._20,
      }}
    >
      <View style={{ gap: spacingY._3 }}>
        <CustomText fontWeight={700}>Full name</CustomText>
        <CustomText size={14}>{user?.fullName}</CustomText>
      </View>

      <View style={{ gap: spacingY._3 }}>
        <CustomText fontWeight={700}>Username</CustomText>
        <CustomText size={14}>{user?.username}</CustomText>
      </View>
    </View>
  );
};

export default CurrentUserBox;
