"use client";

import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "@/lib/i18n/navigation";
import { routing } from "@/lib/i18n/config";
import { withBasePath } from "@/lib/seo/site";

/**
 * EN / 繁 language toggle.
 *
 * The two versions of the site are separate trees, so the toggle is a plain
 * link rather than a client-side swap — it has to survive a static export,
 * where there is no router to switch locales with.
 *
 * The hrefs are built from the locale-stripped path, which next-intl's
 * `usePathname()` returns. Traditional Chinese is the default locale and
 * carries no prefix ("as-needed"), so it lives at the root while English
 * lives under /en. Both shapes hold in the dev server and in the static
 * export alike.
 */
export function LocaleToggle({ className = "" }: { className?: string }) {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("nav");

  const path = pathname === "/" ? "" : pathname;
  const isEnglish = locale === "en";

  const currentLabel = isEnglish ? "EN" : "繁";
  const targetLabel = isEnglish ? "繁" : "EN";
  // The export is built with trailingSlash: true, so the canonical form of
  // every path ends in a slash — but the pathname already carries one there,
  // so it is normalised before the slash is added back.
  const clean = path.replace(/\/+$/, "");
  const target = clean ? `${clean}/` : "/";
  const targetLocale = isEnglish ? "zh-HK" : "en";
  // Only the default locale is served from the root; the other one carries
  // its prefix.
  const href = withBasePath(
    targetLocale === routing.defaultLocale ? target : `/${targetLocale}${target}`,
  );

  return (
    <div
      className={`inline-flex items-center rounded-pill border border-line-strong p-[3px] ${className}`}
      role="group"
      aria-label={t("languageLabel")}
    >
      {/* The chip for the language being read, marked as current. */}
      <span
        aria-current="true"
        className="rounded-pill bg-accent-tint px-3 py-1 text-[13px] font-medium leading-none text-accent"
      >
        {currentLabel}
      </span>
      <span aria-hidden className="px-0.5 text-[13px] leading-none text-line-strong">
        /
      </span>
      <a
        href={href}
        hrefLang={targetLocale}
        lang={targetLocale}
        aria-label={t("switchLanguage", { lang: targetLabel })}
        data-cta-id="nav_language"
        className="rounded-pill px-3 py-1 text-[13px] font-medium leading-none text-ink-muted transition-colors hover:bg-canvas-soft hover:text-accent"
      >
        {targetLabel}
      </a>
    </div>
  );
}
