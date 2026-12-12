import type { Metadata } from "next";
import PixelPlaygroundClient from "./PixelPlaygroundClient";
import { loadPixelButtonSource } from "@/lib/load-source";
import { createBreadcrumbJsonLd, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Pixel Prompt Button — Animated SVG Mosaic Pill Component",
  description:
    "Animated SVG pixel-mosaic action button for React with cursor-reactive hover effects, customizable grid density, and 1-click editable vector SVG export for Figma.",
  path: "/playground/pixel-prompt-button",
  keywords: [
    "pixel mosaic button React",
    "animated SVG button",
    "copy SVG to Figma",
    "AI prompt button UI",
  ],
});

export default function PixelPromptButtonPlaygroundPage() {
  const sourceCode = loadPixelButtonSource();
  const breadcrumbJsonLd = createBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Pixel Prompt Button", path: "/playground/pixel-prompt-button" },
  ]);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PixelPlaygroundClient sourceCode={sourceCode} />
    </>
  );
}
