// @ts-check
import { defineConfig } from "astro/config";

// Sitet bygges som rene, statiske HTML-sider (ingen server).
export default defineConfig({
  site: "https://spektrum-eksamen.netlify.app",
  trailingSlash: "always",
});
