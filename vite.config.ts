import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { resumeDownloads } from "./build/resume-plugin.ts";

export default defineConfig({
  plugins: [
    react(),
    tailwind(),
    resumeDownloads(
      fileURLToPath(new URL("./content/resume-files/", import.meta.url)),
    ),
  ],
  server: {
    fs: {
      deny: [
        ".env",
        ".env.*",
        "*.{crt,pem}",
        "**/.git/**",
        "**/content/resume-files/**",
      ],
    },
  },
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
});
