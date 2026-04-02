import Image from "next/image";
import { urlForImage } from "@/lib/sanity/image";
import type { SanityImageWithAlt } from "@/lib/sanity/types";
import { cn } from "@/lib/utils";

type SanityImgProps = {
  image: SanityImageWithAlt | null | undefined;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fill?: boolean;
  width?: number;
  height?: number;
};

function getDirectUrl(image: SanityImageWithAlt): string | null {
  const asset = image.asset as { url?: string } | undefined;
  return asset?.url ?? null;
}

export function SanityImg({
  image,
  className,
  sizes = "100vw",
  priority,
  fill,
  width = 1600,
  height = 900,
}: SanityImgProps) {
  if (!image) return null;

  const direct = getDirectUrl(image);
  const built = urlForImage(image);
  const src = direct ?? built?.width(width).height(height).quality(88).auto("format").url();
  if (!src) return null;

  const alt = image.alt ?? "";

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        className={cn("object-cover", className)}
        sizes={sizes}
        priority={priority}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      sizes={sizes}
      priority={priority}
    />
  );
}
