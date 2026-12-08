import * as React from "react";
import { useTranslations } from "next-intl";
import { SectionShell } from "@/components/editorial/SectionShell";
import { SectionHeader } from "@/components/editorial/SectionHeader";
import { HexBadge } from "@/components/brand/Hex";

type Step = {
  index: string;
  title: string;
  body: string;
};

/**
 * Section 2 — why the front line will actually use it.
 *
 * The objection this answers is the first one a Hong Kong owner raises:
 * "my staff won't key data into a new system". So the section never asks
 * the team to change. They keep working exactly as they do — WhatsApp
 * conversations, photographed handwritten delivery notes, a PDF dropped
 * into a folder — and the AI reads that mess and turns it into a
 * quotation, an invoice and a stock movement. The owner approves.
 *
 * The three steps are drawn with the same thread device as the end-to-end
 * flow further down: a vertical rail on a phone, a bus across the row when
 * there is room for one.
 */
export function Frontline() {
  const t = useTranslations("home.frontline");
  const steps = t.raw("steps") as Step[];

  return (
    <SectionShell tone="surface" id="frontline">
      <div className="shell section-y-page">
        <SectionHeader
          index="01"
          kicker={t("kicker")}
          title={t("title")}
          lead={t("lead")}
          tone="surface"
        />

        <ol className="mt-12 grid grid-cols-1 gap-9 md:grid-cols-3 md:gap-8">
          {steps.map((step, index) => (
            <li key={step.index} className="relative">
              {/* The vertical rail, phone layout: one step to the next. */}
              {index < steps.length - 1 ? (
                <span
                  aria-hidden
                  className="absolute left-[17px] top-[19px] h-[calc(100%+2.25rem)] w-px bg-line md:hidden"
                />
              ) : null}

              {/* The bus, three-up layout: one line across each pair of
                  badges. The badge sits on top of it. */}
              {index < steps.length - 1 ? (
                <span
                  aria-hidden
                  className="absolute left-[17px] top-[19px] hidden h-px w-[calc(100%+2rem)] bg-line-strong md:block"
                />
              ) : null}

              <HexBadge size={34} tone="legion" className="relative z-10">
                {step.index}
              </HexBadge>

              <h3 className="mt-5 t-display-3 text-ink">{step.title}</h3>
              <p className="mt-2 t-body text-ink-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </SectionShell>
  );
}
