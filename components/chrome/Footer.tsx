import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/lib/i18n/navigation";
import { homeAnchor } from "@/lib/i18n/anchors";
import { Wordmark } from "@/components/brand/Wordmark";
import { LogoMark } from "@/components/brand/LogoMark";
import { HexField } from "@/components/brand/Hex";

/**
 * Footer — a clean four-column bookend.
 *
 * The v4 footer carried a masthead with two buttons and a five-row address
 * block; the homepage is now a single-thread scroll, so the footer steps
 * back to a plain menu with one address line. The four pillars point at the
 * homepage sections that explain them.
 */
export function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const locale = useLocale();

  const pillarLinks = [
    { label: t("crm"), href: homeAnchor(locale, "pillar-crm") },
    { label: t("commerce"), href: homeAnchor(locale, "pillar-commerce") },
    { label: t("finance"), href: homeAnchor(locale, "pillar-finance") },
    { label: t("ultimatePa"), href: homeAnchor(locale, "ultimate-pa") },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-line bg-canvas">
      <HexField
        className="pointer-events-none absolute inset-0 h-full w-full text-ink"
        style={{ opacity: 0.03 }}
      />

      <div className="shell relative pt-14 pb-8">
        {/* Brand block and menu sit on one grid: the address has company to
            sit under, and the four link columns are grouped instead of
            floating across the full width. */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-3">
            <div className="flex items-center gap-4">
              <LogoMark size={34} tone="dark" />
              <Wordmark size="sm" />
            </div>
            <p className="mt-6 t-micro text-ink-muted">
              {t("address")} · hello@legionone.hk
            </p>
          </div>

          {/* Menu */}
          <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-4 lg:col-span-9">
            <FooterCol title={t("product")}>
              {pillarLinks.map((item) => (
                <FooterAnchor key={item.label} href={item.href}>
                  {item.label}
                </FooterAnchor>
              ))}
            </FooterCol>

            <FooterCol title={t("company")}>
              <FooterLink href="/about">{tNav("about")}</FooterLink>
              <FooterLink href="/partners">{tNav("partners")}</FooterLink>
              <FooterLink href="/security">{t("security")}</FooterLink>
              <FooterLink href="/contact">{tNav("contact")}</FooterLink>
            </FooterCol>

            <FooterCol title={t("industry")}>
              <FooterLink href="/use-cases/trading">{t("trading")}</FooterLink>
              <FooterLink href="/use-cases">{t("ecommerce")}</FooterLink>
              <FooterLink href="/use-cases/professional-services">
                {t("professionalServices")}
              </FooterLink>
            </FooterCol>

            <FooterCol title={t("legal")}>
              <FooterLink href="/privacy">{t("privacy")}</FooterLink>
              <FooterLink href="/terms">{t("terms")}</FooterLink>
            </FooterCol>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-line pt-6">
          <p className="t-micro text-ink-muted">
            © {new Date().getFullYear()} LegionOne. {t("rights")}.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h4 className="t-label mb-4 text-ink-muted">{title}</h4>
      <ul className="space-y-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link
        href={href}
        className="t-caption text-ink-muted transition-colors hover:text-accent"
      >
        {children}
      </Link>
    </li>
  );
}

/** Homepage section anchors — plain links, because they carry the locale prefix. */
function FooterAnchor({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <li>
      <a
        href={href}
        className="t-caption text-ink-muted transition-colors hover:text-accent"
      >
        {children}
      </a>
    </li>
  );
}
