import type { SanityImageWithAlt } from "./types";
import { urlForImage } from "./image";

export function resolveImageUrl(
  image: SanityImageWithAlt | null | undefined,
  width = 1200,
  height = 630,
): string | null {
  if (!image) return null;
  const asset = image.asset as { url?: string } | undefined;
  if (asset?.url) {
    const u = new URL(asset.url);
    u.searchParams.set("w", String(width));
    u.searchParams.set("h", String(height));
    u.searchParams.set("fit", "crop");
    u.searchParams.set("auto", "format");
    return u.toString();
  }
  return urlForImage(image)?.width(width).height(height).quality(85).auto("format").url() ?? null;
}
