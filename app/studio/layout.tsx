import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "CoDre-X Studio",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  interactiveWidget: "resizes-content",
};

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return children;
}
