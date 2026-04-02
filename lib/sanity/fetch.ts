import { draftMode } from "next/headers";
import { projectId } from "./env";
import { fallbackHomepage, fallbackSiteSettings, FALLBACK_SLUG } from "./fallback";
import { getSanityClient } from "./client";
import { homepageBySlugQuery, siteSettingsQuery } from "./queries";
import type { HomepageData, SiteSettingsData } from "./types";

export async function loadSiteContent(homeSlug = FALLBACK_SLUG): Promise<{
  homepage: HomepageData;
  settings: SiteSettingsData;
  preview: boolean;
}> {
  const preview = (await draftMode()).isEnabled;

  if (!projectId) {
    return { homepage: fallbackHomepage, settings: fallbackSiteSettings, preview };
  }

  const client = getSanityClient(preview);

  const [homepage, settings] = await Promise.all([
    client.fetch<HomepageData | null>(homepageBySlugQuery, { slug: homeSlug }),
    client.fetch<SiteSettingsData | null>(siteSettingsQuery),
  ]);

  return {
    homepage: homepage ?? fallbackHomepage,
    settings: settings ?? fallbackSiteSettings,
    preview,
  };
}
