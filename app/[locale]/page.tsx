import { Hero } from "@/components/sections/home/Hero";
import { Frontline } from "@/components/sections/home/Frontline";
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
 * Homepage — seven sections, one scroll.
 *
 *   hero and trust bar → why the front line will use it → the three pillars
 *   (one tab at a time) → Ultimate PA (the dark band) → the end-to-end
 *   thread → adoption and trust → the closing call
 *
 * The page is written for a Hong Kong owner who arrived from an ad: it
 * opens on the pain (the evenings spent on Excel), answers the objection
 * that stops every adoption ("my staff won't key data in"), and only then
 * explains the three pillars and the AI on top of them.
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
      <Frontline />
      <Pillars />
      <UltimatePA />
      <FlowStrip />
      <TrustBand />
      <FinalCTA />
    </>
  );
}
