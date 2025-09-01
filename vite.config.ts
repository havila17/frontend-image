import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// Vite runs in ESM, so use process.cwd() instead of __dirname
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@api": path.resolve(process.cwd(), "src/api"),
      "@hooks": path.resolve(process.cwd(), "src/hooks"),
      "@components": path.resolve(process.cwd(), "src/components"),
    },
  },
});
