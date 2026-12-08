"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { CrmProfileCard } from "@/components/brand/mockups/CrmProfileCard";
import { OrderCard } from "@/components/brand/mockups/OrderCard";
import { ArAgeingCard } from "@/components/brand/mockups/ArAgeingCard";
import { SectionShell } from "@/components/editorial/SectionShell";
import { SectionHeader } from "@/components/editorial/SectionHeader";

type CrmMockup = {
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

type CommerceMockup = {
  orderId: string;
  statusLabel: string;
  statusOpen: string;
  statusDone: string;
  stockLine: string;
  lines: string[];
  actionPending: string;
  actionDone: string;
};

type FinanceMockup = {
  invoiceId: string;
  amount: string;
  overdue: string;
  syncedBadge: string;
  auditBadge: string;
  ageingTitle: string;
  ageing: { label: string; value: string }[];
};

type TabBase = {
  index: string;
  label: string;
  title: string;
  promise: string;
  bullets: string[];
  connect: string;
};

/**
 * The tab is a discriminated union on `key`, so TypeScript narrows the
 * mockup to the right shape once the key is known — no unchecked casts.
 */
type Tab =
  | (TabBase & { key: "crm"; mockup: CrmMockup })
  | (TabBase & { key: "commerce"; mockup: CommerceMockup })
  | (TabBase & { key: "finance"; mockup: FinanceMockup });

/**
 * Section 2 — the three pillars, one panel at a time.
 *
 * The old homepage showed the same seven modules four times over. Here each
 * pillar gets one tab and one panel, so the visitor reads a single idea
 * instead of scrolling past the same claim again.
 *
 * The tab is also addressable: the nav dropdown links to #pillar-crm and
 * friends, and picking a tab rewrites the hash, so a pillar can be shared
 * as a link and the browser lands on the right one.
 */
export function Pillars() {
  const t = useTranslations("home.pillars");
  const tabs = React.useMemo(() => t.raw("tabs") as Tab[], [t]);
  const [active, setActive] = React.useState(0);
  const tabRefs = React.useRef<(HTMLButtonElement | null)[]>([]);

  // Open the tab named by the URL hash, on arrival and on hash changes.
  // The hash is the tab's DOM id ("pillar-crm"), which is what the nav
  // dropdown links to; the bare key ("crm") is accepted too.
  React.useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (!hash) return;
      const index = tabs.findIndex(
        (tab) => hash === tab.key || hash === `pillar-${tab.key}`,
      );
      if (index >= 0) setActive(index);
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, [tabs]);

  const select = (index: number) => {
    setActive(index);
    const tab = tabs[index];
    if (tab) {
      window.history.replaceState(null, "", `#pillar-${tab.key}`);
    }
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const last = tabs.length - 1;
    let next = -1;
    if (event.key === "ArrowRight") next = active === last ? 0 : active + 1;
    if (event.key === "ArrowLeft") next = active === 0 ? last : active - 1;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = last;
    if (next < 0) return;
    event.preventDefault();
    select(next);
    tabRefs.current[next]?.focus();
  };

  const tab = tabs[active];

  return (
    <SectionShell tone="paper" id="pillars">
      <div className="shell section-y-page scroll-mt-20">
        <SectionHeader
          index="01"
          kicker={t("kicker")}
          title={t("title")}
          lead={t("lead")}
        />

        {/* Tabs */}
        <div
          role="tablist"
          aria-label={t("tabsLabel")}
          className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-3"
        >
          {tabs.map((item, index) => {
            const selected = index === active;
            return (
              <button
                key={item.key}
                id={`pillar-${item.key}`}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="pillar-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => select(index)}
                onKeyDown={onKeyDown}
                className={`scroll-mt-24 rounded-card border px-5 py-4 text-left transition-colors ${
                  selected
                    ? "border-accent bg-accent-tint"
                    : "border-line bg-white hover:border-line-strong"
                }`}
              >
                <span
                  className={`t-index tabular-nums ${
                    selected ? "text-accent" : "text-ink-muted"
                  }`}
                >
                  {item.index}
                </span>
                <span
                  className={`mt-2 block t-display-3 ${
                    selected ? "text-ink" : "text-ink-muted"
                  }`}
                >
                  {item.label}
                </span>
                <span className="mt-1.5 block t-caption leading-snug text-ink-muted">
                  {item.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Panel */}
        {tab ? (
          <div
            id="pillar-panel"
            role="tabpanel"
            aria-labelledby={`pillar-${tab.key}`}
            key={tab.key}
            className="panel-in mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-6">
              <h3 className="t-display-1 text-ink">{tab.title}</h3>
              <p className="mt-4 t-lead text-ink-muted">{tab.promise}</p>

              <ul className="mt-7 space-y-3.5">
                {tab.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3 t-body text-ink-muted">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {bullet}
                  </li>
                ))}
              </ul>

              <p className="mt-8 inline-flex items-start gap-2 rounded-pill bg-canvas-soft px-4 py-2 t-caption text-ink-muted">
                <span className="shrink-0 font-medium text-ink">
                  {t("connectLabel")}:
                </span>
                <span>{tab.connect}</span>
              </p>
            </div>

            {/* The mockup sits centred against the text column, so the two
                halves of the panel read as one block rather than as a tall
                column with a short card beside it. */}
            <div className="lg:col-span-6 lg:flex lg:items-center">
              {tab.key === "crm" ? (
                <CrmProfileCard {...tab.mockup} />
              ) : tab.key === "commerce" ? (
                <OrderCard {...tab.mockup} />
              ) : (
                <ArAgeingCard {...tab.mockup} />
              )}
            </div>
          </div>
        ) : null}
      </div>
    </SectionShell>
  );
}
