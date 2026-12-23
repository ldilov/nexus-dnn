import { vanillaExtractPlugin } from "@vanilla-extract/vite-plugin";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  base: "/",
  define: {
    __NEXUS_BUILD_ID__: JSON.stringify(process.env.NEXUS_BUILD_ID ?? "dev"),
  },
  plugins: [
    react(),
    vanillaExtractPlugin(),
    VitePWA({
      strategies: "injectManifest",
      srcDir: "src/sw",
      filename: "sw.ts",
      injectRegister: false,
      registerType: "prompt",
      injectManifest: {
        globPatterns: ["index.html"],
        maximumFileSizeToCacheInBytes: 100_000,
      },
      devOptions: {
        enabled: false,
      },
      manifest: false,
    }),
  ],
  build: {
    rollupOptions: {
      input: {
        main: "index.html",
      },
    },
  },
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:3000",
        // Preserve the browser-facing authority for API origin validation.
        changeOrigin: false,
        ws: true,
      },
    },
  },
});
