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
    ...locales.flatMap((locale) => [
      `/${locale}/`,
      `/${locale}/previous/`,
      `/${locale}/privacy/`,
      `/${locale}/cookies/`,
    ]),
  ],
  basename: basePath,
} satisfies Config;
