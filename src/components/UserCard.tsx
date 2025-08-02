import { colors, radius, spacingY } from "@/constant/theme";
import { User } from "@/types";
import { format } from "date-fns";
import React from "react";
import { View } from "react-native";
import { scale, verticalScale } from "react-native-size-matters";
import CustomText from "./CustomText";

interface UserCardProps {
  item: User;
}

const UserCard = ({ item }: UserCardProps) => {
  return (
    <View
      style={{
        borderWidth: 1,
        borderColor: colors.light.NEUTRAL400,
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(10),
        borderRadius: radius._6,
        gap: spacingY._20,
      }}
    >
      <View style={{ gap: spacingY._3 }}>
        <CustomText fontWeight={700} color={colors.light.NEUTRAL500}>
          Full name
        </CustomText>
        <CustomText size={14}>{item.fullName}</CustomText>
      </View>

      <View style={{ gap: spacingY._3 }}>
        <CustomText fontWeight={700} color={colors.light.NEUTRAL500}>
          Username
        </CustomText>
        <CustomText size={14}>{item.username}</CustomText>
      </View>

      <View style={{ gap: spacingY._3 }}>
        <CustomText fontWeight={700} color={colors.light.NEUTRAL500}>
          Registered On
        </CustomText>
        <CustomText size={14}>{format(item.registeredOn, "PPpp")}</CustomText>
      </View>
    </View>
  );
};

export default UserCard;
