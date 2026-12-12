import type { Metadata } from "next";
import { DocsClient } from "@/components/docs/DocsClient";
import { createBreadcrumbJsonLd, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Figma Make Documentation — HTML & shadcn to Figma Make",
  description:
    "Export Zombie UI components as compact HTML Markdown (.md) prompts for Figma Make, editable SVG vector layers, and high-res PNG snapshots for Figma.",
  path: "/docs/figma-make",
  keywords: [
    "html to figma make",
    "shadcn to figma make",
    "html to figma",
    "ui components for figma",
    "figma design system",
    "figma make export",
  ],
});

export default function FigmaMakeDocsPage() {
  const breadcrumbJsonLd = createBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Documentation", path: "/docs" },
    { name: "Figma Make", path: "/docs/figma-make" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <DocsClient initialGuide="figma-make" />
    </>
  );
}
