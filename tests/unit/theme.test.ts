import { expect, it } from "vitest";
import { readPreference, resolveTheme } from "../../src/theme";

it("accepts only supported saved overrides", () => {
  expect(readPreference(null)).toBe("system");
  expect(readPreference("invalid")).toBe("system");
  expect(readPreference("dark")).toBe("dark");
  expect(readPreference("light")).toBe("light");
});

it("follows the system until explicitly overridden", () => {
  expect(resolveTheme("system", true)).toBe("dark");
  expect(resolveTheme("system", false)).toBe("light");
  expect(resolveTheme("light", true)).toBe("light");
  expect(resolveTheme("dark", false)).toBe("dark");
});
