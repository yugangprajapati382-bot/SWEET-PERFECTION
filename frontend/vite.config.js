import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// In development the dev server forwards /api and /uploads to the Express API,
// so the browser sees one origin and CORS never gets in the way.
export default defineConfig({
  plugins: [react()],
  server: { proxy: { "/api": "http://localhost:5000", "/uploads": "http://localhost:5000" } },
});
