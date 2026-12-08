import * as React from "react";
import { useTranslations } from "next-intl";
import { SectionShell } from "@/components/editorial/SectionShell";
import { SectionHeader } from "@/components/editorial/SectionHeader";
import { HexBadge } from "@/components/brand/Hex";

type Step = {
  index: string;
  title: string;
  tag: string;
  body: string;
};

/**
 * Section 5 — the end-to-end thread.
 *
 * This replaces the old "6 pains" and "one working day" pair: two long
 * sections that described the problem twice. One strip, four steps, and the
 * boundary that matters — the invoice locks in Commerce and pushes one way
 * into Finance.
 *
 * The thread is drawn, not implied. Four columns were too narrow to hold a
 * step at 1024px, so the layout runs two-up until the viewport is wide
 * enough for four, and the connector changes with it: a vertical rail down
 * the single column on a phone, one horizontal bus across each row of two
 * in the two-up layout, and one bus across all four on a wide screen.
 */
export function FlowStrip() {
  const t = useTranslations("home.flow");
  const steps = t.raw("steps") as Step[];

  return (
    <SectionShell tone="surface">
      <div className="shell section-y-page">
        <SectionHeader
          index="04"
          kicker={t("kicker")}
          title={t("title")}
          lead={t("lead")}
          tone="surface"
        />

        <div className="relative mt-12">
          {/* The horizontal bus, wide layout: one line running from the
              centre of the first badge to the centre of the last. The
              badges sit on top of it. */}
          <span
            aria-hidden
            className="absolute left-[41px] top-[19px] hidden h-px w-3/4 bg-line-strong xl:block"
          />

          <ol className="grid grid-cols-1 gap-9 md:grid-cols-2 md:gap-x-10 md:gap-y-12 xl:grid-cols-4 xl:gap-x-0 xl:gap-y-0">
            {steps.map((step, index) => (
              <li
                key={step.index}
                className="relative flex gap-4 md:block md:gap-0 xl:px-6"
              >
                {/* The vertical rail. Only the single-column layout draws
                    one: in the two-up grid the steps read left to right and
                    top to bottom, so a rail down a column would contradict
                    the numbering. */}
                {index < steps.length - 1 ? (
                  <span
                    aria-hidden
                    className="absolute left-[17px] top-[19px] h-[calc(100%+2.25rem)] w-px bg-line md:hidden"
                  />
                ) : null}

                {/* The two-up bus: one line across each row of two, from
                    the first badge to the second. The badge sits on top of
                    it, so the line passes behind the hexagon. */}
                {index % 2 === 0 ? (
                  <span
                    aria-hidden
                    className="absolute left-[17px] top-[19px] hidden h-px w-[calc(100%+2.5rem)] bg-line-strong md:block xl:hidden"
                  />
                ) : null}

                <div className="shrink-0 md:mb-4 xl:mb-6">
                  <HexBadge size={34} tone="legion" className="relative z-10">
                    {step.index}
                  </HexBadge>
                </div>

                <div>
                  <p className="t-label text-accent">{step.tag}</p>
                  <h3 className="mt-2 t-display-3 text-ink">{step.title}</h3>
                  <p className="mt-2 t-body text-ink-muted">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </SectionShell>
  );
}
