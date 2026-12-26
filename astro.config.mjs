// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { pwa } from './src/pwa/integration.mjs';
import { LOCALES, ENABLED_LOCALES, DEFAULT_LOCALE } from './src/i18n/locales.mjs';
import { SOON_SECTIONS } from './src/lib/nav.ts';

// SITE và BASE đổi qua biến môi trường để chuyển GitHub Pages ↔ Cloudflare Pages không cần sửa code (AC-2).
const SITE = process.env.SITE_URL ?? 'https://cva4.com';
const BASE = process.env.BASE_PATH ?? '/gym';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'always',
  output: 'static',
  i18n: {
    locales: ENABLED_LOCALES.map((l) => l.code),
    defaultLocale: DEFAULT_LOCALE,
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
  integrations: [
    sitemap({
      // Bỏ các trang noindex: trang ngoại tuyến, trang xem lịch được chia sẻ và các mục "Sắp có".
      filter: (page) => ![...SOON_SECTIONS, 'offline', 'programs/shared'].some((s) => page.endsWith(`/${s}/`)),
      i18n: {
        defaultLocale: DEFAULT_LOCALE,
        locales: Object.fromEntries(ENABLED_LOCALES.map((l) => [l.code, l.hreflang])),
      },
    }),
    pwa({ base: BASE }),
  ],
});
