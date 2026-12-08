import { defineRouting } from "next-intl/routing";

/**
 * Hong Kong Chinese is the default locale, so `/` is the Traditional
 * Chinese site and `/en` is the English version.
 *
 * The audience is Hong Kong SME owners reached through paid ads and cold
 * outreach, so the landing page has to be the one they read natively.
 *
 * `localeDetection` is off: without it the dev middleware reads the
 * browser's Accept-Language header and sends an English-preferring browser
 * to /en, while the static export — which has no middleware — always serves
 * Chinese at the root. The two have to behave the same, so the header is
 * ignored in both.
 */
export const routing = defineRouting({
  locales: ["zh-HK", "en"],
  defaultLocale: "zh-HK",
  localePrefix: "as-needed",
  localeDetection: false,
});

export type AppLocale = (typeof routing.locales)[number];
