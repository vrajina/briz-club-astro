import { defineConfig } from "astro/config";
import node from "@astrojs/node";

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || "https://briz.club",
  output: "server",
  trailingSlash: "never",
  devToolbar: {
    enabled: false
  },
  adapter: node({
    mode: "standalone"
  }),
  server: {
    host: "0.0.0.0",
    port: 4321
  }
});
