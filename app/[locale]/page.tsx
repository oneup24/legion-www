import { Hero } from "@/components/sections/home/Hero";
import { Pillars } from "@/components/sections/home/Pillars";
import { UltimatePA } from "@/components/sections/home/UltimatePA";
import { FlowStrip } from "@/components/sections/home/FlowStrip";
import { TrustBand } from "@/components/sections/home/TrustBand";
import { FinalCTA } from "@/components/sections/home/FinalCTA";
import { buildMetadata } from "@/lib/seo/metadata";
import { organizationJsonLd } from "@/lib/seo/jsonld";
import { JsonLdScript } from "@/components/JsonLdScript";
import type { SeoLocale } from "@/lib/seo/pages";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return buildMetadata("home", locale as "en" | "zh-HK");
}

/**
 * Homepage — the "3+1 architecture", six sections, one scroll.
 *
 *   hero and trust bar → the three pillars (one tab at a time) →
 *   Ultimate PA (the dark band) → the end-to-end thread → adoption and
 *   trust → the closing call
 *
 * The previous homepage ran sixteen sections and repeated the same module
 * list four times over. The point of the new one is that a visitor should
 * be able to say what LegionOne is after five seconds.
 */
export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  // Read the locale from the route params rather than next-intl's
  // getLocale(), which reads request headers and cannot be prerendered.
  const { locale } = await params;

  return (
    <>
      <JsonLdScript data={organizationJsonLd(locale as SeoLocale)} />
      <Hero />
      <Pillars />
      <UltimatePA />
      <FlowStrip />
      <TrustBand />
      <FinalCTA />
    </>
  );
}
