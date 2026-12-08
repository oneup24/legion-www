"use client";

import * as React from "react";
import { Check } from "lucide-react";

/**
 * Commerce micro-mockup — an order card that locks its invoice.
 *
 * The button is live: pressing it moves the card from "awaiting confirmation"
 * to the locked state, which is the one-way Commerce → Finance boundary the
 * homepage has to make obvious.
 */
export type OrderCardProps = {
  orderId: string;
  statusLabel: string;
  statusOpen: string;
  statusDone: string;
  stockLine: string;
  lines: string[];
  actionPending: string;
  actionDone: string;
};

export function OrderCard({
  orderId,
  statusLabel,
  statusOpen,
  statusDone,
  stockLine,
  lines,
  actionPending,
  actionDone,
}: OrderCardProps) {
  const [locked, setLocked] = React.useState(false);

  return (
    <div className="overflow-hidden rounded-card border border-line bg-white">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
        <span className="t-display-3 text-ink">{orderId}</span>
        <span
          className={`rounded-pill px-3 py-1 text-[11px] font-medium ${
            locked ? "bg-success/12 text-success" : "bg-canvas-soft text-ink-muted"
          }`}
        >
          {locked ? statusDone : statusOpen}
        </span>
      </div>

      {/* Order lines */}
      <div className="px-5 py-4">
        <p className="t-label text-ink-muted">{statusLabel}</p>
        <ul className="mt-3 space-y-2">
          {lines.map((line) => (
            <li key={line} className="t-caption text-ink-muted">
              {line}
            </li>
          ))}
        </ul>

        <div className="mt-4 flex items-center gap-2 rounded-tile bg-accent-tint px-3 py-2.5">
          <span className="text-[13px] font-medium text-accent">{stockLine}</span>
        </div>
      </div>

      {/* Action */}
      <div className="border-t border-line px-5 py-4">
        {locked ? (
          <div className="flex items-center gap-2 text-[13px] font-medium text-success">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-success/15">
              <Check size={12} strokeWidth={2.5} aria-hidden />
            </span>
            {actionDone}
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setLocked(true)}
            data-cta-id="mockup_order_lock"
            className="btn btn-accent btn-sm w-full"
          >
            {actionPending}
          </button>
        )}
      </div>
    </div>
  );
}
