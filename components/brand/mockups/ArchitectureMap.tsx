import * as React from "react";

/**
 * The 3+1 architecture diagram.
 *
 * Three pillars sit at the bottom and feed up into a single Ultimate PA bar.
 * It is drawn with plain elements rather than an SVG so the connectors stay
 * crisp at any width and the labels can be translated.
 *
 * The three-column diagram needs roughly 900px to stay legible, so the
 * narrow layout is a vertical stack instead: same three pillars, same bar,
 * one column.
 */
export type ArchitectureMapProps = {
  crm: string;
  commerce: string;
  finance: string;
  xero: string;
  ultimatePa: string;
};

export function ArchitectureMap({
  crm,
  commerce,
  finance,
  xero,
  ultimatePa,
}: ArchitectureMapProps) {
  const pillars = [
    { label: crm, note: "" },
    { label: commerce, note: "" },
    { label: finance, note: xero },
  ];

  return (
    <div className="w-full">
      {/* Wide: three columns feeding one bar */}
      <div className="hidden sm:block">
        {/* The bar */}
        <div className="mx-auto max-w-[380px]">
          <div className="rounded-[18px] bg-accent px-6 py-4 text-center text-white shadow-[0_0_0_7px_rgba(1,102,230,0.09)]">
            <span className="t-display-3 block">{ultimatePa}</span>
          </div>
          {/* Stem down to the bus */}
          <div className="mx-auto h-6 w-px bg-accent/35" />
        </div>

        {/* Bus + drops */}
        <div className="relative">
          <div className="absolute left-[16.666%] right-[16.666%] top-0 h-px bg-accent/35" />
          <div className="grid grid-cols-3 items-start">
            {pillars.map((pillar) => (
              <div key={pillar.label} className="flex flex-col items-center px-3">
                <div className="h-8 w-px bg-accent/35" />
                <div className="flex w-full items-center justify-center gap-1 rounded-tile border border-line bg-white px-2.5 py-4 text-center">
                  <span className="whitespace-nowrap text-[13px] font-semibold text-ink">
                    {pillar.label}
                  </span>
                  {pillar.note ? (
                    <span className="whitespace-nowrap text-[12px] text-ink-muted">
                      → {pillar.note}
                    </span>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Narrow: the same three pillars in one column */}
      <div className="sm:hidden">
        <div className="rounded-[18px] bg-accent px-5 py-4 text-center text-white shadow-[0_0_0_6px_rgba(1,102,230,0.09)]">
          <span className="t-display-3 block">{ultimatePa}</span>
        </div>
        <div className="mx-auto h-5 w-px bg-accent/35" />

        <ul className="space-y-3">
          {pillars.map((pillar) => (
            <li key={pillar.label} className="flex items-center gap-3">
              <span className="h-px w-4 shrink-0 bg-accent/35" />
              <span className="h-px w-px shrink-0 bg-accent/35" />
              <span className="flex w-full items-center justify-between gap-2 rounded-tile border border-line bg-white px-4 py-3">
                <span className="text-[14px] font-semibold text-ink">
                  {pillar.label}
                </span>
                {pillar.note ? (
                  <span className="text-[13px] text-ink-muted">
                    → {pillar.note}
                  </span>
                ) : null}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
