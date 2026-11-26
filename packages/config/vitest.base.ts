import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig, mergeConfig, type ViteUserConfig } from "vitest/config";

export const setupFile = fileURLToPath(
  new URL("./vitest.setup.ts", import.meta.url),
);

export const baseVitestConfig: ViteUserConfig = {
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: [setupFile],
  },
};

export function createVitestConfig(overrides: ViteUserConfig = {}) {
  return defineConfig(mergeConfig(baseVitestConfig, overrides));
}

export default defineConfig(baseVitestConfig);
