import createMiddleware from "next-intl/middleware";
import { routing } from "./lib/i18n/config";

/**
 * Locale routing for the dev server.
 *
 * `localePrefix: "as-needed"` is implemented by next-intl's middleware: it
 * serves the default locale at the root ("/pricing") and rewrites the other
 * locales ("/zh-HK/pricing"). Without it, every un-prefixed English URL 404s
 * in `next dev` while working perfectly in the static export, because
 * `scripts/postbuild.mjs` flattens `out/en/` to `out/` to compensate.
 *
 * The middleware is therefore a dev-only convenience. Static export does not
 * support middleware, so the production build has to fall back to the
 * postbuild flattening — see the note in scripts/postbuild.mjs.
 */
export default createMiddleware(routing);

export const config = {
  matcher: "/((?!api|_next|_vercel|brand|og|.*\\..*).*)",
};
