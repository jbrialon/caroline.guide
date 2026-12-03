// @ts-check
import { defineConfig, envField, fontProviders } from "astro/config";
import { loadEnv } from "vite";

const { DIRECTUS_URL } = loadEnv(
  process.env.NODE_ENV ?? "production",
  process.cwd(),
  "",
);

// https://astro.build/config
export default defineConfig({
  site: "https://www.lescrinieresdescimes.com",
  devToolbar: {
    enabled: false,
  },
  env: {
    schema: {
      DIRECTUS_URL: envField.string({
        context: "server",
        access: "public",
        url: true,
      }),
    },
  },
  image: {
    // lets <Image> download and optimize the photos stored in Directus
    remotePatterns: [
      { protocol: "https", hostname: new URL(DIRECTUS_URL).hostname },
    ],
  },
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Young Serif",
      cssVariable: "--font-serif",
      weights: [400],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["Georgia", "serif"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "Figtree",
      cssVariable: "--font-sans",
      weights: [400, 500, 600],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["system-ui", "sans-serif"],
    },
  ],
});
