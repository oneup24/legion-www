import * as React from "react";
import { Check } from "lucide-react";

/**
 * Finance micro-mockup — an AR ageing card.
 *
 * The point of the card is the one-way sync: the invoice is already in
 * Xero, and the audit trail is locked. The ageing bars make the overdue
 * bucket obvious at a glance.
 */
export type ArAgeingCardProps = {
  invoiceId: string;
  amount: string;
  overdue: string;
  syncedBadge: string;
  auditBadge: string;
  ageingTitle: string;
  ageing: { label: string; value: string }[];
};

export function ArAgeingCard({
  invoiceId,
  amount,
  overdue,
  syncedBadge,
  auditBadge,
  ageingTitle,
  ageing,
}: ArAgeingCardProps) {
  const max = React.useMemo(() => {
    const values = ageing.map((row) => {
      const digits = row.value.replace(/[^\d.]/g, "");
      return Number(digits) || 0;
    });
    return Math.max(...values, 1);
  }, [ageing]);

  return (
    <div className="overflow-hidden rounded-card border border-line bg-white">
      {/* Invoice */}
      <div className="border-b border-line px-5 py-5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <span className="t-index text-ink-muted">{invoiceId}</span>
          <span className="t-display-3 text-ink">{amount}</span>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="rounded-pill bg-error/10 px-3 py-1 text-[11px] font-medium text-error">
            {overdue}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-pill bg-success/12 px-3 py-1 text-[11px] font-medium text-success">
            <Check size={11} strokeWidth={2.5} aria-hidden />
            {syncedBadge}
          </span>
          <span className="rounded-pill bg-canvas-soft px-3 py-1 text-[11px] font-medium text-ink-muted">
            {auditBadge}
          </span>
        </div>
      </div>

      {/* Ageing */}
      <div className="px-5 py-4">
        <p className="t-label text-ink-muted">{ageingTitle}</p>
        <ul className="mt-4 space-y-3.5">
          {ageing.map((row, i) => {
            const digits = row.value.replace(/[^\d.]/g, "");
            const value = Number(digits) || 0;
            const pct = Math.round((value / max) * 100);
            const overdueRow = i === ageing.length - 1;
            return (
              <li key={row.label}>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="t-caption text-ink-muted">{row.label}</span>
                  <span
                    className={`t-caption tabular-nums ${
                      overdueRow ? "font-medium text-ink" : "text-ink-muted"
                    }`}
                  >
                    {row.value}
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-canvas-deep">
                  <div
                    className={`h-full rounded-full ${
                      overdueRow ? "bg-accent" : "bg-line-strong"
                    }`}
                    style={{ width: `${Math.max(pct, 4)}%` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
