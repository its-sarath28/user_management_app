import { TextProps, TextStyle, ViewStyle } from "react-native";

export type ScreenWrapperProps = {
  style?: ViewStyle;
  children: React.ReactNode;
};

export type CustomTextProps = {
  size?: number;
  color?: string;
  fontWeight?: TextStyle["fontWeight"];
  children: any | null;
  style?: TextStyle;
  textProps?: TextProps;
  fontFamily?: "Light" | "Regular" | "Medium" | "SemiBold" | "Bold";
  ellipsizeMode?: "head" | "middle" | "tail" | "clip";
  numberOfLines?: number;
};

export interface User {
  fullName: string;
  username: string;
  password: string;
  registeredOn: Date;
  isAdmin?: boolean;
}
