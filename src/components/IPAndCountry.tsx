import React, { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { scale, verticalScale } from "react-native-size-matters";

import CustomText from "./CustomText";

import { colors, radius, spacingY } from "@/constant/theme";

import { getCountryByIP, getIPAddress } from "@/libs/helpers";

const IPAndCountry = () => {
  const [apiData, setApiData] = useState({
    ip: "",
    country: "",
  });

  useEffect(() => {
    const fetchIPAndLocation = async () => {
      try {
        const ip = await getIPAddress();
        const country = await getCountryByIP(ip);
        setApiData({ ip, country });
      } catch (error) {
        console.error("Error fetching IP/Country:", error);
      }
    };

    fetchIPAndLocation();
  }, []);

  return (
    <View
      style={{
        marginTop: verticalScale(20),
        marginBottom: verticalScale(15),
        marginHorizontal: scale(20),
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: colors.light.WHITE,
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(5),
        borderRadius: radius._3,
        shadowColor: colors.light.NEUTRAL900,
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
      }}
    >
      <View style={{ flexDirection: "column", gap: spacingY._5 }}>
        <CustomText fontWeight={700}>User IP</CustomText>
        <CustomText size={12} color={colors.light.NEUTRAL500}>
          {apiData.ip || (
            <ActivityIndicator size={"small"} color={colors.light.NEUTRAL900} />
          )}
        </CustomText>
      </View>

      <View style={{ flexDirection: "column", gap: spacingY._5 }}>
        <CustomText fontWeight={700}>User Country</CustomText>
        <CustomText size={12} color={colors.light.NEUTRAL500}>
          {apiData.country || (
            <ActivityIndicator size={"small"} color={colors.light.NEUTRAL900} />
          )}
        </CustomText>
      </View>
    </View>
  );
};

export default IPAndCountry;
