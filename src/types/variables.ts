import { TextStyle, ViewStyle } from "react-native";

export type ThemeColors = {
  primary: string;
  secondary: string;
  accent: string;

  background: string;
  cardBackground: string;
  overlay: string;

  textImportant: string,
  textMuted: string;
  text: string,

  divider: string;
  icon: string;
  disabled: string;

  transparency: string,
};

export type NamedStyles<T> = { [P in keyof T]: ViewStyle | TextStyle };