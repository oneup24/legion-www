"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { ArchitectureMap } from "@/components/brand/mockups/ArchitectureMap";
import { HexField, HexOutline } from "@/components/brand/Hex";
import { whatsappUrl } from "@/lib/contact";

/**
 * Section 1 — hero and trust bar.
 *
 * The old hero was a three-slide carousel with a section menu pinned to its
 * bottom edge and a caption underneath the artwork apologising for the
 * screenshots. All three are gone: the page opens on one clear statement,
 * the 3+1 diagram says what the product is, and the visitor's next move is
 * a button rather than a carousel control.
 *
 * The first call to action is WhatsApp, not a form. A Hong Kong owner
 * reached through an ad answers a message faster than they fill in a form,
 * and the demo booking stays one click away in the nav and the closing
 * band.
 */
export function Hero() {
  const t = useTranslations("home.hero");
  const trust = t.raw("trust") as string[];

  return (
    <section className="relative overflow-hidden bg-canvas">
      <HexField
        className="pointer-events-none absolute inset-0 h-full w-full text-ink"
        style={{ opacity: 0.022 }}
      />
      <HexOutline
        size={720}
        strokePx={1}
        className="pointer-events-none absolute -right-72 -top-40 text-accent"
        style={{ opacity: 0.05 }}
      />

      <div className="shell relative grid grid-cols-1 items-center gap-12 pt-[120px] pb-14 lg:grid-cols-12 lg:gap-16 lg:pt-[164px] lg:pb-20">
        {/* Statement */}
        <div className="lg:col-span-7">
          <p className="t-label text-accent">{t("eyebrow")}</p>

          <h1 className="hero-h1 mt-6 t-display-hero t-balance text-ink">
            {t("h1")}
          </h1>

          <p className="mt-6 t-lead max-w-xl text-ink-muted">{t("sub")}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              data-cta-id="hero_whatsapp"
              className="btn btn-accent"
            >
              {t("primaryCta")}
            </a>
            <a href="#frontline" className="btn btn-ghost">
              {t("secondaryCta")}
            </a>
          </div>
        </div>

        {/* The architecture */}
        <div className="lg:col-span-5">
          <ArchitectureMap
            crm={t("visual.crm")}
            commerce={t("visual.commerce")}
            finance={t("visual.finance")}
            xero={t("visual.xero")}
            ultimatePa={t("visual.ultimatePa")}
          />
          <p className="mt-5 text-center t-micro text-ink-muted">
            {t("visual.caption")}
          </p>
        </div>
      </div>

      {/* Trust strip — grouped, not scattered across the full width */}
      <div className="relative border-y border-line bg-canvas-soft">
        <div className="shell py-6">
          <ul className="grid grid-cols-1 gap-x-10 gap-y-3 sm:grid-cols-2 xl:max-w-5xl xl:grid-cols-4">
            {trust.map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <Check
                  size={15}
                  strokeWidth={2}
                  className="shrink-0 text-accent"
                  aria-hidden
                />
                <span className="t-caption text-ink-muted">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
