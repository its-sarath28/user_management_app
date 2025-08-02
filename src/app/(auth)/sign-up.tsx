import { router } from "expo-router";
import { LockIcon, UserIcon } from "phosphor-react-native";
import React, { useState } from "react";
import { ScrollView, TouchableOpacity, View } from "react-native";
import { scale, verticalScale } from "react-native-size-matters";

import { colors, radius, spacingX, spacingY } from "@/constant/theme";

import CustomInput from "@/components/CustomInput";
import CustomText from "@/components/CustomText";
import ScreenWrapper from "@/components/ScreenWrapper";

const SignUp = () => {
  const [data, setData] = useState({
    fullName: "",
    username: "",
    password: "",
  });

  return (
    <ScreenWrapper>
      <ScrollView
        contentContainerStyle={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: 20,
        }}
      >
        <CustomText size={24}>Sign Up</CustomText>

        <View
          style={{
            width: "100%",
            gap: spacingY._25,
            marginTop: verticalScale(20),
          }}
        >
          <CustomInput
            leftIcon={<UserIcon size={verticalScale(20)} />}
            placeholder="Full name"
            value={data.fullName}
            onChangeText={(value) => setData({ ...data, fullName: value })}
          />

          <CustomInput
            leftIcon={<UserIcon size={verticalScale(20)} />}
            placeholder="Username"
            value={data.username}
            onChangeText={(value) => setData({ ...data, username: value })}
          />

          <CustomInput
            leftIcon={<LockIcon size={verticalScale(20)} />}
            placeholder="Password"
            value={data.password}
            onChangeText={(value) => setData({ ...data, password: value })}
            secureTextEntry
          />
        </View>

        <TouchableOpacity
          style={{
            marginTop: verticalScale(20),
            backgroundColor: colors.light.NEUTRAL900,
            paddingHorizontal: scale(20),
            paddingVertical: verticalScale(10),
            borderRadius: radius._3,
          }}
        >
          <CustomText color={colors.light.NEUTRAL100} size={14}>
            Sign Up
          </CustomText>
        </TouchableOpacity>

        <View
          style={{
            flexDirection: "row",
            gap: spacingX._3,
            marginTop: verticalScale(15),
          }}
        >
          <CustomText size={12}>Already have an account?</CustomText>
          <TouchableOpacity onPress={() => router.push("/(auth)/sign-in")}>
            <CustomText size={12} fontWeight="800">
              Login now!
            </CustomText>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

export default SignUp;
