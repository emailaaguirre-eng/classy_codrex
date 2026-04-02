import { DraftIndicator } from "@/components/draft/DraftIndicator";
import { FooterSignature } from "@/components/layout/FooterSignature";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { HomepageSections } from "@/components/sections/HomepageSections";
import { FALLBACK_SLUG } from "@/lib/sanity/fallback";
import { loadSiteContent } from "@/lib/sanity/fetch";
import { resolveImageUrl } from "@/lib/sanity/resolve-image-url";
import type { Metadata } from "next";
import { cache } from "react";

const defaultDescription =
  "A signature of exceptional digital work. Precision, atmosphere, and structure—where interfaces, systems, and operations meet craft.";

const getPageContent = cache(async () => loadSiteContent(FALLBACK_SLUG));

export async function generateMetadata(): Promise<Metadata> {
  const { homepage, settings } = await getPageContent();
  const seo = homepage.seo ?? settings.defaultSeo;
  const title = seo?.metaTitle ?? settings.siteTitle ?? "CoDre-X";
  const description = seo?.metaDescription ?? defaultDescription;
  const og = resolveImageUrl(seo?.ogImage ?? settings.defaultSeo?.ogImage);

  return {
    title,
    description,
    keywords: seo?.keywords ?? settings.defaultSeo?.keywords,
    openGraph: {
      title,
      description: description ?? undefined,
      images: og ? [{ url: og, width: 1200, height: 630, alt: seo?.ogImage?.alt || "CoDre-X" }] : undefined,
    },
    twitter: {
      title,
      description: description ?? undefined,
      images: og ? [og] : undefined,
    },
  };
}

export default async function Home() {
  const { homepage, settings, preview } = await getPageContent();
  const sections = homepage.sections ?? [];
  const footer = settings.footer;

  return (
    <>
      <SiteHeader siteTitle={settings.siteTitle} />
      {preview ? <DraftIndicator /> : null}
      <main id="main">
        <HomepageSections sections={sections} />
      </main>
      {footer ? <FooterSignature data={footer} /> : null}
    </>
  );
}
