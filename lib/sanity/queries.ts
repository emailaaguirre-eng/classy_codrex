import { defineQuery } from "next-sanity";

export const siteSettingsQuery = defineQuery(`
  *[_type == "siteSettings" && _id == "siteSettings"][0]{
    siteTitle,
    defaultSeo,
    footer
  }
`);

/** Modular sections with image assets expanded for next/image */
export const homepageBySlugQuery = defineQuery(`
  *[_type == "homepage" && slug.current == $slug][0]{
    title,
    slug,
    seo,
    sections[]{
      _key,
      _type,
      ...,
      hero{
        ...,
        backgroundImage{
          ...,
          asset->{ _id, url }
        }
      },
      signals[]{
        ...,
        image{
          ...,
          asset->{ _id, url }
        }
      },
      content{
        ...,
        pillars[]{ title, body },
        quote
      }
    }
  }
`);
