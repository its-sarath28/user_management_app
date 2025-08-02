import React from "react";
import { TextInput, TextInputProps, View } from "react-native";

import { colors } from "@/constant/theme";

interface CustomInputProps {
  leftIcon?: React.ReactNode;
  placeholder?: string;
  value: string;
  onChangeText: (value: string) => void;
  inputProps?: TextInputProps;
  secureTextEntry?: boolean;
}

const CustomInput = ({
  leftIcon,
  placeholder = "Enter text",
  onChangeText,
  value,
  inputProps,
  secureTextEntry,
}: CustomInputProps) => {
  return (
    <View
      style={{
        borderBottomWidth: 0.9,
        width: "100%",
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
      }}
    >
      {leftIcon && leftIcon}

      <TextInput
        placeholder={placeholder}
        placeholderTextColor={colors.light.NEUTRAL500}
        style={{
          flex: 1,
          fontSize: 16,
          color: colors.light.NEUTRAL900,
        }}
        onChangeText={onChangeText}
        value={value}
        secureTextEntry={secureTextEntry}
        {...inputProps}
      />
    </View>
  );
};

export default CustomInput;
