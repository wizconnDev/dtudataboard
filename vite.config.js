import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  base: "/dashboard/",
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        target: "http://47.103.38.50:8082",
        changeOrigin: true,
      },
    },
  },
});
