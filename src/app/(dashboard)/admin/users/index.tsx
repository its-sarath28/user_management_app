import { router } from "expo-router";
import { CaretLeftIcon } from "phosphor-react-native";
import React from "react";
import { Pressable, View } from "react-native";
import { scale, verticalScale } from "react-native-size-matters";

import CustomText from "@/components/CustomText";
import ScreenWrapper from "@/components/ScreenWrapper";

import { colors, radius, spacingY } from "@/constant/theme";

const UserList = () => {
  return (
    <ScreenWrapper>
      <View
        style={{
          marginTop: verticalScale(20),
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingHorizontal: scale(20),
        }}
      >
        <Pressable
          onPress={() => router.back()}
          style={{
            paddingHorizontal: scale(10),
            paddingVertical: verticalScale(10),
            borderRadius: radius._10,
            backgroundColor: colors.light.NEUTRAL200,
          }}
        >
          <CaretLeftIcon size={verticalScale(15)} weight="bold" />
        </Pressable>

        <CustomText
          size={12}
          fontWeight={800}
          style={{ textAlign: "center", flex: 1 }}
        >
          Users
        </CustomText>

        <View
          style={{
            width: scale(40),
          }}
        />
      </View>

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

        <View style={{ gap: spacingY._3 }}>
          <CustomText fontWeight={700}>Registered On</CustomText>
          <CustomText size={14}>02 Aug 2025</CustomText>
        </View>
      </View>
    </ScreenWrapper>
  );
};

export default UserList;
