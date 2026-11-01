import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    projects: [
      {
        extends: true,
        test: {
          name: "unit",
          include: ["src/**/*.test.tsx"],
          exclude: ["src/**/*.browser.test.tsx"],
          environment: "jsdom",
          setupFiles: ["src/test/setup.ts"],
        },
      },
      {
        // Styling tests: real Chromium with the compiled theme, so hover,
        // focus and the order Tailwind emits state variants in all apply.
        extends: true,
        plugins: [tailwindcss()],
        // Pre-bundle every dependency the components import before the run.
        // Otherwise Vite finds a new one partway through, reloads the page,
        // and the test file fails to import. The scan only runs without a
        // cache, so the first local run after importing a new Base UI part
        // can still fail this way; run it again.
        optimizeDeps: { entries: ["src/**/*.tsx"] },
        test: {
          name: "browser",
          include: ["src/**/*.browser.test.tsx"],
          setupFiles: ["src/test/browser-setup.ts"],
          browser: {
            enabled: true,
            headless: true,
            provider: playwright(),
            instances: [{ browser: "chromium" }],
          },
        },
      },
    ],
  },
});
