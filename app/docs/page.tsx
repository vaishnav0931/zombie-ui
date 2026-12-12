import type { Metadata } from "next";
import { DocsClient } from "@/components/docs/DocsClient";
import { createBreadcrumbJsonLd, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Documentation — Figma to React, shadcn & Figma Make Guide",
  description:
    "Learn how to use Zombie UI for Figma to React, shadcn to Figma Make, and HTML to Figma workflows with zero-dependency TSX components and 1-click SVG/PNG exports.",
  path: "/docs",
  keywords: [
    "Zombie UI documentation",
    "html to figma make",
    "shadcn to figma make",
    "figma to react guide",
    "ui components for figma",
    "design engineer tools",
  ],
});

export default function DocsPage() {
  const breadcrumbJsonLd = createBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Documentation", path: "/docs" },
  ]);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <DocsClient />
    </>
  );
}
