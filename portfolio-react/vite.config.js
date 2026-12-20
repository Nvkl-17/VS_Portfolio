import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "./",
  // host: true listens on every address, so both localhost and 127.0.0.1 work
  server: { host: true, port: 5173 },
  preview: { host: true, port: 4173 },
  optimizeDeps: { include: ["react", "react-dom", "react-router-dom"] },
});
