import { scale, verticalScale } from "react-native-size-matters";

export const colors = {
  light: {
    BLACK: "#000",
    WHITE: "#FFF",

    RED: "#F44336",

    PURE_BLACK: "#000",
    PURE_WHITE: "#FFF",

    NEUTRAL100: "#f5f5f5",
    NEUTRAL200: "#e5e5e5",
    NEUTRAL300: "#d4d4d4",
    NEUTRAL400: "#a3a3a3",
    NEUTRAL500: "#737373",
    NEUTRAL600: "#525252",
    NEUTRAL700: "#404040",
    NEUTRAL800: "#262626",
    NEUTRAL900: "#171717",
  },
  dark: {
    WHITE: "#000",
    BLACK: "#FFF",

    RED: "#F44336",

    PURE_BLACK: "#000",
    PURE_WHITE: "#FFF",

    NEUTRAL100: "#171717",
    NEUTRAL200: "#262626",
    NEUTRAL300: "#404040",
    NEUTRAL400: "#525252",
    NEUTRAL500: "#737373",
    NEUTRAL600: "#a3a3a3",
    NEUTRAL700: "#d4d4d4",
    NEUTRAL800: "#e5e5e5",
    NEUTRAL900: "#f5f5f5",
  },
};

export const spacingX = {
  _3: scale(3),
  _5: scale(5),
  _7: scale(7),
  _10: scale(10),
  _12: scale(12),
  _15: scale(15),
  _20: scale(20),
  _25: scale(25),
  _30: scale(30),
  _35: scale(35),
  _40: scale(40),
};

export const spacingY = {
  _3: verticalScale(3),
  _5: verticalScale(5),
  _7: verticalScale(7),
  _10: verticalScale(10),
  _12: verticalScale(12),
  _15: verticalScale(15),
  _17: verticalScale(17),
  _20: verticalScale(20),
  _25: verticalScale(25),
  _30: verticalScale(30),
  _35: verticalScale(35),
  _40: verticalScale(40),
  _50: verticalScale(50),
  _60: verticalScale(60),
};

export const radius = {
  _3: verticalScale(3),
  _6: verticalScale(6),
  _10: verticalScale(10),
  _12: verticalScale(12),
  _15: verticalScale(15),
  _17: verticalScale(17),
  _20: verticalScale(20),
  _30: verticalScale(30),
};
