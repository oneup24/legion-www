import * as React from "react";
import { User } from "lucide-react";
import { HexIcon } from "@/components/brand/Hex";

/**
 * CRM micro-mockup — a contact profile card.
 *
 * The old CRM mockup was a full kanban board drawn as SVG, which made it
 * unreadable on a phone and impossible to translate. This one is a single
 * record card drawn in HTML so it scales down cleanly and every label comes
 * from the message file.
 */
export type CrmProfileCardProps = {
  clientName: string;
  clientType: string;
  tierLabel: string;
  tier: string;
  repLabel: string;
  rep: string;
  quotationsTitle: string;
  quotations: string[];
  timelineTitle: string;
  timeline: string[];
};

export function CrmProfileCard({
  clientName,
  clientType,
  tierLabel,
  tier,
  repLabel,
  rep,
  quotationsTitle,
  quotations,
  timelineTitle,
  timeline,
}: CrmProfileCardProps) {
  return (
    <div className="overflow-hidden rounded-card border border-line bg-white">
      {/* Record header */}
      <div className="flex items-start gap-4 border-b border-line px-5 py-5">
        <HexIcon size={44} tone="legionTint" className="shrink-0">
          <User size={18} strokeWidth={1.75} className="text-accent" aria-hidden />
        </HexIcon>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="t-display-3 text-ink">{clientName}</span>
            <span className="rounded-pill bg-canvas-soft px-2.5 py-1 text-[11px] font-medium text-ink-muted">
              {clientType}
            </span>
            <span className="rounded-pill bg-accent-tint px-2.5 py-1 text-[11px] font-medium text-accent">
              {tierLabel} {tier}
            </span>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1">
            <span className="t-caption text-ink-muted">{repLabel}</span>
            <span className="t-caption text-ink">{rep}</span>
          </div>
        </div>
      </div>

      {/* Linked records */}
      <div className="grid grid-cols-1 divide-y divide-line sm:grid-cols-2 sm:divide-x sm:divide-y-0">
        <div className="px-5 py-4">
          <p className="t-label text-ink-muted">{quotationsTitle}</p>
          <ul className="mt-3 space-y-2.5">
            {quotations.map((q) => (
              <li
                key={q}
                className="flex items-center gap-2.5 rounded-tile bg-canvas-soft px-3 py-2 text-[13px] text-ink"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {q}
              </li>
            ))}
          </ul>
        </div>

        <div className="px-5 py-4">
          <p className="t-label text-ink-muted">{timelineTitle}</p>
          <ul className="mt-3 space-y-2.5">
            {timeline.map((item, i) => (
              <li key={item} className="flex items-start gap-2.5 text-[13px] text-ink-muted">
                <span
                  className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                    i === 0 ? "bg-accent" : "bg-line-strong"
                  }`}
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
