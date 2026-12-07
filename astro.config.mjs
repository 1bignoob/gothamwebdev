import { defineConfig } from "astro/config";

const base = `/${(process.env.SITE_BASE || "/").replace(/^\/+|\/+$/g, "")}`;

export default defineConfig({
  site: "https://www.gothamwebdev.com",
  base,
  output: "static",
  trailingSlash: "always",
  build: { format: "directory" },
});