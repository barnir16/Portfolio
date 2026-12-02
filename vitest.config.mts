import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

/**
 * Vitest config for unit and component tests.
 *
 * - react: compiles JSX in test files
 * - resolve.tsconfigPaths: Vite's built-in support for the "@/..." import
 *   alias from tsconfig.json (replaces the old vite-tsconfig-paths plugin)
 * - jsdom: a fake browser DOM so components can render without a real browser
 * - setupFiles: shared setup that runs before every test file
 */
export default defineConfig({
  plugins: [react()],
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./vitest.setup.ts"],
  },
});
