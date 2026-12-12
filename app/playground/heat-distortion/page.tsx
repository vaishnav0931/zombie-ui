import type { Metadata } from "next";
import HeatDistortionPlaygroundClient from "./HeatDistortionPlaygroundClient";
import { loadHeatDistortionSource } from "@/lib/load-source";
import { createBreadcrumbJsonLd, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Heat Distortion Studio — WebGL Thermal Shimmer Shader",
  description:
    "Real-time WebGL thermal shimmer and chromatic aberration shader for custom typography or uploaded images in React, with high-res PNG export for Figma.",
  path: "/playground/heat-distortion",
  keywords: [
    "heat distortion shader React",
    "WebGL thermal shimmer",
    "chromatic aberration text effect",
    "WebGL canvas PNG export",
  ],
});

export default function HeatDistortionPlaygroundPage() {
  const sourceCode = loadHeatDistortionSource();
  const breadcrumbJsonLd = createBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Heat Distortion", path: "/playground/heat-distortion" },
  ]);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <HeatDistortionPlaygroundClient sourceCode={sourceCode} />
    </>
  );
}
