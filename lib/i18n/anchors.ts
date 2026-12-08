import { routing } from "./config";
import { withBasePath } from "@/lib/seo/site";

/**
 * Homepage anchors, in the current locale.
 *
 * The three pillars and the Ultimate PA are explained on the homepage, so
 * every reference to them — the nav dropdown, the footer — links straight to
 * the section that explains it rather than to a generic product page.
 *
 * English is the default locale and carries no prefix; the Hong Kong Chinese
 * version lives under /zh-HK. The trailing slash matches the canonical URL
 * used by the static export.
 *
 * These are plain anchors, so the deployment's base path has to be added by
 * hand — Next's own Link component does that on its own.
 */
export function homeAnchor(locale: string, hash: string): string {
  const path =
    locale === routing.defaultLocale ? `/#${hash}` : `/${locale}/#${hash}`;
  return withBasePath(path);
}
