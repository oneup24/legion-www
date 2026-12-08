import * as React from "react";
import { useTranslations } from "next-intl";
import { ShieldCheck } from "lucide-react";
import { Link } from "@/lib/i18n/navigation";
import { SectionShell } from "@/components/editorial/SectionShell";
import { SectionHeader } from "@/components/editorial/SectionHeader";

type OnboardingStep = { index: string; title: string; body: string };

/**
 * Section 5 — adoption, proof and the accounting relationship.
 *
 * Four separate bands used to carry this: onboarding, numbers, security and
 * the partner programme. They are one executive band here, because a busy
 * owner reads it once.
 */
export function TrustBand() {
  const t = useTranslations("home.trust");
  const tSecurity = useTranslations("home.security");
  const onboarding = t.raw("onboarding") as OnboardingStep[];
  const metrics = t.raw("metrics") as string[];
  const badges = tSecurity.raw("items") as { label: string; desc: string }[];

  return (
    <SectionShell tone="paper">
      <div className="shell section-y-page">
        <SectionHeader index="04" kicker={t("kicker")} title={t("title")} lead={t("lead")} />

        {/* Part A — onboarding */}
        <div className="mt-12">
          <p className="t-label text-ink-muted">{t("onboardingTitle")}</p>
          <ol className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {onboarding.map((step) => (
              <li
                key={step.index}
                className="rounded-card border border-line bg-canvas-soft px-5 py-6"
              >
                <span className="t-index tabular-nums text-accent">{step.index}</span>
                <h3 className="mt-3 t-display-3 text-ink">{step.title}</h3>
                <p className="mt-2 t-caption leading-relaxed text-ink-muted">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* Part B — the numbers */}
        <div className="mt-12 border-y border-line py-8">
          <p className="t-label text-ink-muted">{t("metricsTitle")}</p>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-7 lg:grid-cols-4">
            {metrics.map((metric) => (
              <li
                key={metric}
                className="border-t-2 border-accent pt-4 t-display-2 t-balance text-ink"
              >
                {metric}
              </li>
            ))}
          </ul>
        </div>

        {/* Part C — accountant and security */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="flex flex-col rounded-card border border-line bg-white px-6 py-8">
            <h3 className="t-display-2 text-ink">{t("partnerTitle")}</h3>
            <p className="mt-4 t-body text-ink-muted">{t("partnerBody")}</p>
            <Link
              href="/partners"
              className="link-arrow mt-6 inline-flex self-start text-accent"
            >
              {t("partnerCta")}
            </Link>
          </div>

          <div className="flex flex-col rounded-card border border-line bg-inverse px-6 py-8">
            <div className="flex items-center gap-2.5">
              <ShieldCheck
                size={17}
                strokeWidth={1.75}
                className="text-accent-bright"
                aria-hidden
              />
              <h3 className="t-display-3 text-inverse-ink">{tSecurity("label")}</h3>
            </div>
            <ul className="mt-6 grid flex-1 grid-cols-2 grid-rows-2 gap-3">
              {badges.map((badge) => (
                <li
                  key={badge.label}
                  className="flex items-center rounded-tile border border-line-inverse px-4 py-3 t-caption text-inverse-muted"
                >
                  {badge.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
