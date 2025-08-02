import { Text, TextStyle } from "react-native";
import { verticalScale } from "react-native-size-matters";

import { colors } from "@/constant/theme";

import { CustomTextProps } from "@/types";

const CustomText = ({
  size,
  color = colors.light.NEUTRAL900,
  fontWeight = "400",
  children,
  fontFamily = "Regular",
  style,
  textProps = {},
  ellipsizeMode,
  numberOfLines,
}: CustomTextProps) => {
  const textStyles: TextStyle = {
    fontSize: size ? verticalScale(size) : verticalScale(10),
    color,
    fontWeight,
    fontFamily,
  };

  return (
    <Text
      style={[textStyles, style]}
      {...textProps}
      allowFontScaling={false}
      {...(ellipsizeMode ? { ellipsizeMode } : {})}
      {...(numberOfLines ? { numberOfLines } : {})}
    >
      {children}
    </Text>
  );
};

export default CustomText;
