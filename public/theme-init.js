/* global document, localStorage, matchMedia */
try {
  const preference = localStorage.getItem("portfolio-theme");
  document.documentElement.dataset.theme =
    preference === "light" || preference === "dark"
      ? preference
      : matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
} catch {
  // CSS retains a readable default when storage is unavailable.
}
