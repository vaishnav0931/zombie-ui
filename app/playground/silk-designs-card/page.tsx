import type { Metadata } from "next";
import SilkDesignsPlaygroundClient from "./SilkDesignsPlaygroundClient";
import { loadSilkDesignsCardSource } from "@/lib/load-source";
import { createBreadcrumbJsonLd, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Silk Designs Card — 3D WebGL Fragment Shader Component",
  description:
    "Interactive 300x300 Designs card powered by a domain-warped fBm 3D silk WebGL fragment shader, pointer-steered specular & rim lighting, inline SVG notched cream panel, and 3D tilt.",
  path: "/playground/silk-designs-card",
  keywords: [
    "3D silk shader React",
    "domain warped fbm WebGL",
    "3D tilt card CSS",
    "SVG notched card React",
  ],
});

export default function SilkDesignsCardPlaygroundPage() {
  const sourceCode = loadSilkDesignsCardSource();
  const breadcrumbJsonLd = createBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Silk Designs Card", path: "/playground/silk-designs-card" },
  ]);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <SilkDesignsPlaygroundClient sourceCode={sourceCode} />
    </>
  );
}
