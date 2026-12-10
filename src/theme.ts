export const themeKey = "portfolio-theme";
export type Theme = "light" | "dark";
export type Preference = Theme | "system";

export function readPreference(value: string | null): Preference {
  return value === "light" || value === "dark" ? value : "system";
}

export function resolveTheme(
  preference: Preference,
  prefersDark: boolean,
): Theme {
  return preference === "system"
    ? prefersDark
      ? "dark"
      : "light"
    : preference;
}
