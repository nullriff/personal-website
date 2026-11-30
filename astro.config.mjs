import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://arjunchikara.com",
  integrations: [sitemap()],
  devToolbar: {
    enabled: false,
  },
});
