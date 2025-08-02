import { colors, radius, spacingY } from "@/constant/theme";
import React from "react";
import { View } from "react-native";
import { scale, verticalScale } from "react-native-size-matters";
import CustomText from "./CustomText";

const CurrentUserBox = () => {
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
        <CustomText size={14}>SARATH R S</CustomText>
      </View>

      <View style={{ gap: spacingY._3 }}>
        <CustomText fontWeight={700}>Username</CustomText>
        <CustomText size={14}>itssarath</CustomText>
      </View>
    </View>
  );
};

export default CurrentUserBox;
