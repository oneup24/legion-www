"use client";

import * as React from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useBookDemo } from "./useBookDemo";
import { Link, usePathname } from "@/lib/i18n/navigation";
import { homeAnchor } from "@/lib/i18n/anchors";
import { whatsappUrl } from "@/lib/contact";
import { Wordmark } from "@/components/brand/Wordmark";
import { LogoMark } from "@/components/brand/LogoMark";
import { LocaleToggle } from "./LocaleToggle";

/**
 * Top navigation — four destinations, one primary action.
 *
 * The Product entry opens a dropdown of the four pillars, because the
 * "3+1" architecture is the thing a visitor has to understand first, and a
 * flat link list would hide it. Each pillar points at the homepage section
 * that explains it.
 *
 * The nav sits on a light bar from the first pixel: the v4 canvas is white,
 * so a transparent-over-dark header would be a leftover from the old dark
 * hero.
 */
export function GlobalNav({ locale: _locale }: { locale: string }) {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [productOpen, setProductOpen] = React.useState(false);
  const { setOpen: setBookOpen, setSource } = useBookDemo();

  React.useEffect(() => {
    setMobileOpen(false);
    setProductOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    if (!productOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setProductOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [productOpen]);

  const pillarHref = (hash: string) => homeAnchor(locale, hash);

  const pillars: {
    key: string;
    label: string;
    href: string;
    blurb: string;
  }[] = [
    {
      key: "crm",
      label: t("productCrm"),
      href: pillarHref("pillar-crm"),
      blurb: t("productCrmBlurb"),
    },
    {
      key: "commerce",
      label: t("productCommerce"),
      href: pillarHref("pillar-commerce"),
      blurb: t("productCommerceBlurb"),
    },
    {
      key: "finance",
      label: t("productFinance"),
      href: pillarHref("pillar-finance"),
      blurb: t("productFinanceBlurb"),
    },
    {
      key: "ultimate-pa",
      label: t("productUltimatePa"),
      href: pillarHref("ultimate-pa"),
      blurb: t("productUltimatePaBlurb"),
    },
  ];

  const links: { href: string; label: string }[] = [
    { href: "/use-cases", label: t("useCases") },
    { href: "/pricing", label: t("pricing") },
    { href: "/partners", label: t("partners") },
  ];

  const isActive = (href: string) =>
    href !== "/" && pathname.startsWith(href);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-white/90 backdrop-blur-md">
        <div className="shell flex h-[68px] items-center justify-between gap-6">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-3 text-ink transition-opacity hover:opacity-70"
            aria-label="LegionOne home"
          >
            <LogoMark size={26} tone="dark" />
            <Wordmark size="sm" />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-7 lg:flex">
            <div
              className="relative"
              onMouseEnter={() => setProductOpen(true)}
              onMouseLeave={() => setProductOpen(false)}
            >
              <button
                type="button"
                onClick={() => setProductOpen((v) => !v)}
                aria-expanded={productOpen}
                aria-haspopup="true"
                aria-label={t("productMenuLabel")}
                className={`flex items-center gap-1.5 py-2 text-[15px] font-medium transition-colors ${
                  isActive("/product") ? "text-ink" : "text-ink-muted hover:text-ink"
                }`}
              >
                {t("products")}
                <ChevronDown
                  size={14}
                  strokeWidth={1.75}
                  className={`transition-transform duration-200 ${
                    productOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden
                />
              </button>

              {productOpen ? (
                <div className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3">
                  <div className="w-[300px] overflow-hidden rounded-card border border-line bg-white p-2 shadow-[0_12px_36px_rgba(16,19,24,0.10)]">
                    {pillars.map((pillar) => (
                      <a
                        key={pillar.key}
                        href={pillar.href}
                        className="block rounded-tile px-4 py-3 transition-colors hover:bg-canvas-soft"
                      >
                        <span className="block text-[15px] font-medium text-ink">
                          {pillar.label}
                        </span>
                        <span className="mt-1 block text-[13px] leading-snug text-ink-muted">
                          {pillar.blurb}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[15px] font-medium transition-colors ${
                  isActive(item.href) ? "text-ink" : "text-ink-muted hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right controls */}
          <div className="hidden items-center gap-3 lg:flex">
            <LocaleToggle />
            <button
              type="button"
              onClick={() => {
                setSource("nav");
                setBookOpen(true);
              }}
              data-cta-id="nav_book_demo"
              className="btn btn-accent btn-sm"
            >
              {t("bookDemo")}
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            aria-label={mobileOpen ? t("closeMenu") : t("openMenu")}
            aria-expanded={mobileOpen}
            className="flex h-11 w-11 items-center justify-center text-ink lg:hidden"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      {mobileOpen ? (
        <div className="fixed inset-x-0 top-[68px] bottom-0 z-30 overflow-y-auto bg-canvas lg:hidden">
          <nav className="shell flex flex-col pt-4 pb-10">
            <p className="t-label text-ink-muted">{t("products")}</p>
            <div className="mt-3 flex flex-col">
              {pillars.map((pillar) => (
                <a
                  key={pillar.key}
                  href={pillar.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-baseline gap-3 border-b border-line py-4"
                >
                  <span className="t-display-3 text-ink">{pillar.label}</span>
                  <span className="t-caption text-ink-muted">{pillar.blurb}</span>
                </a>
              ))}
            </div>

            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="border-b border-line py-4 t-display-3 text-ink-muted"
              >
                {item.label}
              </Link>
            ))}

            <div className="mt-8 flex items-center justify-between">
              <LocaleToggle />
              <span className="t-caption text-ink-muted">{t("languageLabel")}</span>
            </div>

            <button
              type="button"
              onClick={() => {
                setSource("nav_mobile");
                setBookOpen(true);
                setMobileOpen(false);
              }}
              className="btn btn-accent mt-8 w-full"
            >
              {t("bookDemo")}
            </button>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost mt-3 w-full"
            >
              WhatsApp
            </a>
          </nav>
        </div>
      ) : null}
    </>
  );
}
