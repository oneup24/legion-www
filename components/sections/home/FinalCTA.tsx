"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { useBookDemo } from "@/components/chrome/useBookDemo";
import { whatsappUrl } from "@/lib/contact";

/**
 * Section 7 — the closing call.
 *
 * Two ways to start: the demo, or WhatsApp. Hong Kong owners reach for
 * WhatsApp first, and a form is a worse first move than a message.
 *
 * The old closing band was full-bleed brand blue; this one is a quiet grey
 * band, because the dark Ultimate PA block above already carries the page's
 * one moment of contrast.
 */
export function FinalCTA() {
  const t = useTranslations("home.final");
  const { setOpen: setBookOpen, setSource } = useBookDemo();

  return (
    <section className="bg-canvas-soft">
      <div className="shell section-y-page">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-7">
            <p className="t-label text-accent">{t("kicker")}</p>
            <h2 className="mt-5 t-display-1 t-balance text-ink">
              {t("headline")}
            </h2>
            <p className="mt-5 t-lead max-w-2xl text-ink-muted">{t("sub")}</p>
          </div>

          <div className="lg:col-span-5 lg:justify-self-end">
            {/* The support promise, right above the two ways to start. */}
            <div className="mb-6 rounded-card border border-line bg-canvas px-5 py-4">
              <p className="t-caption text-ink-muted">{t("supportNote")}</p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch lg:flex-col lg:items-end xl:flex-row xl:items-center xl:justify-end">
              <button
                type="button"
                onClick={() => {
                  setSource("final");
                  setBookOpen(true);
                }}
                data-cta-id="final_book_demo"
                className="btn btn-accent btn-lg"
              >
                {t("primaryCta")}
              </button>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                data-cta-id="final_whatsapp"
                className="btn btn-ghost btn-lg"
              >
                {t("secondaryCta")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
