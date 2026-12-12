import type { Metadata } from "next";
import { DocsClient } from "@/components/docs/DocsClient";
import { createBreadcrumbJsonLd, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "React & Next.js Documentation — Zero-Dependency UI Components",
  description:
    "Install and use Zombie UI WebGL shaders, Canvas posters, and SVG components in React, Next.js, and shadcn/ui projects with zero external dependencies.",
  path: "/docs/react",
  keywords: [
    "figma to react",
    "react webgl components",
    "shadcn ui components",
    "nextjs interactive components",
    "frontend developer components",
    "design engineer tools",
  ],
});

export default function ReactDocsPage() {
  const breadcrumbJsonLd = createBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Documentation", path: "/docs" },
    { name: "React", path: "/docs/react" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <DocsClient initialGuide="react" />
    </>
  );
}
