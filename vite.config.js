import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    host: "127.0.0.1", // Bind directly to localhost IP
    port: 5178,        // New safe port
    strictPort: true   // Fail if 5178 is blocked
  }
});