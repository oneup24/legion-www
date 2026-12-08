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
 * Section 4 — the end-to-end thread.
 *
 * This replaces the old "6 pains" and "one working day" pair: two long
 * sections that described the problem twice. One strip, four steps, and the
 * boundary that matters — the invoice locks in Commerce and pushes one way
 * into Finance.
 */
export function FlowStrip() {
  const t = useTranslations("home.flow");
  const steps = t.raw("steps") as Step[];

  return (
    <SectionShell tone="surface">
      <div className="shell section-y">
        <SectionHeader
          index="03"
          kicker={t("kicker")}
          title={t("title")}
          lead={t("lead")}
          tone="surface"
        />

        <div className="relative mt-14">
          {/* The vertical rail, mobile */}
          <div
            aria-hidden
            className="absolute bottom-10 left-[17px] top-10 w-px bg-line lg:hidden"
          />

          <ol className="grid grid-cols-1 gap-9 lg:grid-cols-4 lg:gap-0">
            {steps.map((step, index) => (
              <li
                key={step.index}
                className="relative flex gap-4 lg:block lg:px-6"
              >
                {/* The horizontal thread, desktop: a line drawn from the
                    previous badge's centre to this one. The columns have no
                    gap, so one column's width is exactly a quarter of the
                    row, and the offset back by 100% lands on the badge
                    above it. */}
                {index > 0 ? (
                  <span
                    aria-hidden
                    className="absolute left-[-100%] top-[17px] hidden h-px w-[calc(100%+41px)] bg-line-strong lg:block"
                  />
                ) : null}

                <div className="shrink-0 lg:mb-6">
                  <HexBadge size={34} tone="legion">
                    {step.index}
                  </HexBadge>
                </div>

                <div className="lg:mt-0">
                  <p className="t-label text-accent">{step.tag}</p>
                  <h3 className="mt-2 t-display-3 text-ink">{step.title}</h3>
                  <p className="mt-2 t-caption leading-relaxed text-ink-muted">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </SectionShell>
  );
}
