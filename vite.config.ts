import fs from "node:fs";
import path from "node:path";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

function spa404FallbackPlugin() {
  return {
    name: "spa-404-fallback",
    closeBundle() {
      const distDir = path.resolve(process.cwd(), "dist");
      const indexHtml = path.join(distDir, "index.html");
      const fallbackHtml = path.join(distDir, "404.html");
      if (fs.existsSync(indexHtml)) {
        fs.copyFileSync(indexHtml, fallbackHtml);
      }
    },
  };
}

export default defineConfig({
  base: "/",
  plugins: [react(), tailwindcss(), spa404FallbackPlugin()],
  server: {
    host: true,
    port: 3000,
  },
});
