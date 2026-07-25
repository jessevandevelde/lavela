import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  // Keep the SQLite database and admin uploads created inside dist at runtime.
  build: {
    emptyOutDir: false
  },
  server: {
    port: 4173,
    strictPort: false,
    proxy: {
      "/api": {
        target: "http://localhost",
        changeOrigin: true,
        rewrite: (path) => `/la-vela-website/dist${path}`
      },
      "/uploads": {
        target: "http://localhost",
        changeOrigin: true,
        rewrite: (path) => `/la-vela-website/dist${path}`
      }
    }
  },
  preview: {
    port: 4173,
    strictPort: false
  }
});
