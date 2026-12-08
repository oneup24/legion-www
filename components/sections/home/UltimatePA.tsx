"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { Sparkles } from "lucide-react";
import { SectionShell } from "@/components/editorial/SectionShell";
import { SectionHeader } from "@/components/editorial/SectionHeader";

type ResponseRow = { tag: string; headline: string; meta: string };
type ResponseTile = { label: string; value: string };

type Preset = {
  key: string;
  label: string;
  prompt: string;
  response: {
    tag: string;
    headline: string;
    meta: string;
    note: string;
    rows: ResponseRow[];
    tiles: ResponseTile[];
    actions: string[];
  };
};

/**
 * Section 3 — Ultimate PA.
 *
 * The one dark band on the page. The pillars above it are light and
 * explanatory; this block is the proof that they are connected, so it needs
 * to look different before the visitor has read a word of it.
 *
 * The three presets are live: pressing one swaps the prompt and the answer.
 */
export function UltimatePA() {
  const t = useTranslations("home.ultimatePa");
  const presets = React.useMemo(() => t.raw("presets") as Preset[], [t]);
  const pillars = t.raw("pillars") as string[];
  const [active, setActive] = React.useState(0);

  const preset = presets[active];

  return (
    <SectionShell tone="paper" id="ultimate-pa">
      <div className="shell section-y-page scroll-mt-20">
        <div className="rounded-[28px] bg-inverse px-6 py-12 lg:px-16 lg:py-16">
          {/* Header */}
          <div>
            <p className="t-label text-accent-bright">{t("kicker")}</p>
            <h2 className="mt-5 t-display-1 t-balance max-w-4xl text-inverse-ink">
              {t("title")}
            </h2>
            <p className="mt-5 t-lead max-w-2xl text-inverse-muted">
              {t("sub")}
            </p>
          </div>

          {/* Connected pillars. Every separator travels with the pill it
              introduces, so a wrap never leaves a dangling "+" on its own
              line. */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line-inverse pt-6">
            <p className="t-label text-inverse-muted">{t("connectedLabel")}</p>
            <div className="flex flex-wrap items-center gap-2">
              {pillars.map((pillar, i) => {
                const last = i === pillars.length - 1;
                const pill = (
                  <span
                    className={`rounded-pill border px-4 py-1.5 text-[13px] font-medium ${
                      last
                        ? "border-accent bg-accent text-white"
                        : "border-line-inverse text-inverse-muted"
                    }`}
                  >
                    {pillar}
                  </span>
                );

                if (i === 0) {
                  return <React.Fragment key={pillar}>{pill}</React.Fragment>;
                }

                return (
                  <span key={pillar} className="inline-flex items-center gap-2">
                    <span aria-hidden className="text-[13px] text-inverse-muted">
                      {last ? "→" : "+"}
                    </span>
                    {pill}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Command panel */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
            {/* The controls: the three preset prompts, and the one that is
                currently loaded. The loaded prompt sits under the list so
                the two columns come out the same height. */}
            <div className="lg:col-span-4">
              <p className="t-label text-inverse-muted">{t("presetsLabel")}</p>
              <div className="mt-4 flex flex-col gap-2.5">
                {presets.map((item, index) => {
                  const selected = index === active;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setActive(index)}
                      data-cta-id={`pa_preset_${item.key}`}
                      className={`flex w-full items-center gap-3 rounded-tile border px-4 py-3.5 text-left transition-colors ${
                        selected
                          ? "border-accent bg-accent/12"
                          : "border-line-inverse hover:border-inverse-muted/50 hover:bg-inverse-2"
                      }`}
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold tabular-nums ${
                          selected
                            ? "bg-accent text-white"
                            : "bg-inverse-3 text-inverse-muted"
                        }`}
                      >
                        {index + 1}
                      </span>
                      <span
                        className={`text-[15px] font-medium ${
                          selected ? "text-inverse-ink" : "text-inverse-muted"
                        }`}
                      >
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {preset ? (
                <div
                  key={`prompt-${preset.key}`}
                  className="panel-in mt-6 rounded-card border border-line-inverse bg-inverse-2 px-5 py-4"
                >
                  <div className="flex items-center gap-2">
                    <Sparkles
                      size={14}
                      strokeWidth={1.75}
                      className="text-accent-bright"
                      aria-hidden
                    />
                    <span className="t-micro text-inverse-muted">
                      {preset.label}
                    </span>
                  </div>
                  <p className="mt-3 t-body text-inverse-ink">{preset.prompt}</p>
                </div>
              ) : null}
            </div>

            {/* The answer */}
            {preset ? (
              <div className="lg:col-span-8" key={preset.key}>
                {/* The answer */}
                <div className="panel-in flex min-h-full flex-col rounded-card border border-line-inverse bg-inverse-2">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line-inverse px-5 py-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <PillarTag tag={preset.response.tag} />
                      <span className="t-display-3 text-inverse-ink">
                        {preset.response.headline}
                      </span>
                    </div>
                    <span className="t-caption text-inverse-muted">
                      {preset.response.meta}
                    </span>
                  </div>

                  {preset.response.rows.length > 0 ? (
                    <ul className="flex flex-1 flex-col divide-y divide-line-inverse">
                      {preset.response.rows.map((row) => (
                        <li
                          key={row.headline}
                          className="flex flex-1 flex-wrap items-center gap-x-4 gap-y-1 px-5 py-4"
                        >
                          <PillarTag tag={row.tag} />
                          <span className="t-body flex-1 text-inverse-ink">
                            {row.headline}
                          </span>
                          <span className="t-caption text-inverse-muted">
                            {row.meta}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {preset.response.tiles.length > 0 ? (
                    <div className="grid flex-1 grid-cols-1 gap-px bg-line-inverse sm:grid-cols-3">
                      {preset.response.tiles.map((tile) => (
                        <div key={tile.label} className="bg-inverse-2 px-5 py-4">
                          <p className="t-micro text-inverse-muted">
                            {tile.label}
                          </p>
                          <p className="mt-2 t-display-3 tabular-nums text-inverse-ink">
                            {tile.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : null}

                  <div className="flex flex-wrap items-center gap-3 border-t border-line-inverse px-5 py-4">
                    <span className="t-caption text-inverse-muted">
                      {preset.response.note}
                    </span>
                    {preset.response.actions.map((action, i) => (
                      <button
                        key={action}
                        type="button"
                        className={`btn btn-sm ${
                          i === 0 ? "btn-accent" : "btn-ghost-dark"
                        }`}
                      >
                        {action}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}

/**
 * A small colour-coded chip so the visitor can see which pillar a line came
 * from. The pillar names are product names and stay the same in both
 * languages, so the mapping is fixed.
 */
function PillarTag({ tag }: { tag: string }) {
  const tone =
    tag === "CRM"
      ? "bg-pillar-crm/15 text-pillar-crm"
      : tag === "Commerce"
        ? "bg-pillar-commerce/15 text-pillar-commerce"
        : "bg-pillar-finance/15 text-pillar-finance";

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-pill px-3 py-1 text-[11px] font-medium ${tone}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden />
      {tag}
    </span>
  );
}
