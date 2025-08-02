import { colors, spacingY } from "@/constant/theme";
import React from "react";
import { TouchableOpacity, View } from "react-native";
import { scale, verticalScale } from "react-native-size-matters";
import CustomText from "./CustomText";

const Header = () => {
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
        <CustomText size={14}>Sarath R S</CustomText>
      </View>

      <TouchableOpacity
        style={{
          backgroundColor: colors.light.NEUTRAL300,
          paddingVertical: scale(10),
          paddingHorizontal: scale(15),
          borderRadius: scale(99),
        }}
      >
        <CustomText size={14} fontWeight={"900"}>
          S
        </CustomText>
      </TouchableOpacity>
    </View>
  );
};

export default Header;
