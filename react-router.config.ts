import type { Config } from "@react-router/dev/config";
import { locales } from "./app/lib/i18n/config.ts";
import { basePath } from "./base-path.ts";

export default {
  // Static site: no server at runtime, every route is prerendered at build time.
  ssr: false,
  prerender: [
    "/",
    "/sitemap.xml",
    "/robots.txt",
    "/manifest.webmanifest",
    ...locales.map((locale) => `/${locale}/`),
  ],
  basename: basePath,
} satisfies Config;
