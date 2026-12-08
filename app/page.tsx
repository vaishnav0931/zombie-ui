import type { Metadata } from "next";
import { CatalogClient } from "@/components/catalog/CatalogClient";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Interactive React Shaders & Figma-Ready UI Components",
  description:
    "Explore and customize live WebGL shaders and animated SVG React components—Silk Designs Card, Growth Poster, Paper Burn Button, Pixel Prompt Button, and Heat Distortion—with 1-click JSX/TSX copy and Figma export.",
  path: "/",
  keywords: [
    "React UI component playground",
    "WebGL fragment shader React",
    "copy paste React UI",
    "Figma SVG PNG export",
  ],
});

export default function HomePage() {
  return <CatalogClient />;
}
