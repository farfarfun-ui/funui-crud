import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [vue()],
  test: {
    server: {
      deps: { inline: ["element-plus", "plus-pro-components"] }
    },
    clearMocks: true,
    environment: "jsdom",
    include: ["test/**/*.test.{ts,tsx,js}"]
  }
});
