import { ThemeColors } from "../types/variables";
import { lightMode } from "./colors";

class ThemeVariables {
  private colors: ThemeColors;

  constructor() {
    this.colors = {
      primary: lightMode.primary,
      secondary: lightMode.secondary,
      accent: lightMode.accent,

      background: lightMode.background,
      cardBackground: lightMode.cardBackground,
      overlay: lightMode.overlay,

      textMuted: lightMode.textMuted,
      textImportant: lightMode.textImportant,
      text: lightMode.text,

      divider: lightMode.divider,
      icon: lightMode.icon,
      disabled: lightMode.disabled,

      transparency: lightMode.transparency

    };
  }

  get primary() {
    return this.colors.primary;
  }
  get secondary() {
    return this.colors.secondary;
  }
  get accent() {
    return this.colors.accent;
  }

  get background() {
    return this.colors.background;
  }
  get cardBackground() {
    return this.colors.cardBackground;
  }
  get overlay() {
    return this.colors.overlay;
  }


  get textImportant() {
    return this.colors.textImportant;
  }
  get textMuted() {
    return this.colors.textMuted;
  }
  get text() {
    return this.colors.text;
  }

  get divider() {
    return this.colors.divider;
  }
  get icon() {
    return this.colors.icon;
  }
  get disabled() {
    return this.colors.disabled;
  }

  get transparency() {
    return this.colors.transparency;
  }

  set primary(value: string) {
    this.colors.primary = value;
  }
  set secondary(value: string) {
    this.colors.secondary = value;
  }
  set accent(value: string) {
    this.colors.accent = value;
  }

  set background(value: string) {
    this.colors.background = value;
  }
  set cardBackground(value: string) {
    this.colors.cardBackground = value;
  }
  set overlay(value: string) {
    this.colors.overlay = value;
  }

  set textImportant(value: string) {
    this.colors.textImportant = value;
  }
  set textMuted(value: string) {
    this.colors.textMuted = value;
  }
  set text(value: string) {
    this.colors.text = value;
  }

  set divider(value: string) {
    this.colors.divider = value;
  }
  set icon(value: string) {
    this.colors.icon = value;
  }
  set disabled(value: string) {
    this.colors.disabled = value;
  }

  set transparency(value: string) {
    this.colors.transparency = value;
  }

  updateColors(newColors: Partial<ThemeColors>) {
    this.colors = { ...this.colors, ...newColors };
  }
}

const Variables = new ThemeVariables();
export default Variables;
