import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Set DOCS_BASE=/repo-name/ when deploying to GitHub Pages project sites.
export default defineConfig({
  base: process.env.DOCS_BASE ?? "/",
  plugins: [react()],
});
