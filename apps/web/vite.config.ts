import react from "@vitejs/plugin-react"
import path from "node:path"
import { defineConfig } from "vite"
import tailwindcss from "@tailwindcss/vite"

export default defineConfig({
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  plugins: [react(), tailwindcss()],
  build: {
    emptyOutDir: false,
    outDir: path.resolve(__dirname, "dist/public"),
    rollupOptions: {
      input: path.resolve(__dirname, "src/client/main.tsx"),
      output: {
        entryFileNames: "assets/index.js",
        chunkFileNames: "assets/[name].js",
        assetFileNames: "assets/[name].css",
      },
    },
  },
})
