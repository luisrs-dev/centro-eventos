import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import node from "@astrojs/node";
import tailwind from "@tailwindcss/vite";
export default defineConfig({
  output: "server",
  server: { host: "127.0.0.1", port: Number(process.env.WEB_PORT || 4322) },
  adapter: node({ mode: "standalone" }),
  integrations: [react()],
  vite: { plugins: [tailwind()] },
});
