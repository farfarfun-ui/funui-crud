import { resolve } from "node:path";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [vue()],
  publicDir: false,
  build: {
    lib: {
      entry: resolve(import.meta.dirname, "src/index.ts"),
      name: "FarfarfunUiCrud",
      fileName: format => `index.${format}.js`
    },
    rollupOptions: {
      treeshake: true,
      external: [
        "vue",
        "element-plus",
        "plus-pro-components",
        "@farfarfun-ui/utils"
      ],
      output: {
        globals: {
          vue: "Vue",
          "element-plus": "ElementPlus",
          "plus-pro-components": "PlusProComponents",
          "@farfarfun-ui/utils": "FarfarfunUiUtils"
        },
        exports: "named"
      }
    }
  }
});
