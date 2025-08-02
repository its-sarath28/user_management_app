import React from "react";
import { StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { colors } from "@/constant/theme";

import { ScreenWrapperProps } from "@/types";

const ScreenWrapper = ({ style, children }: ScreenWrapperProps) => {
  return (
    <SafeAreaView
      style={[style, { flex: 1, backgroundColor: colors.light.WHITE }]}
    >
      <StatusBar
        barStyle="dark-content"
        backgroundColor={colors.light.WHITE}
        translucent={false}
      />

      {children}
    </SafeAreaView>
  );
};

export default ScreenWrapper;
