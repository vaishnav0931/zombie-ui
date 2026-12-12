import type { Metadata } from "next";
import { CatalogClient } from "@/components/catalog/CatalogClient";
import { createPageMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "React UI and figma Make Component for Designers and Engineers",
  description:
    "Zombie UI provides frontend developer components and UI components for Figma—tune live WebGL silk shaders, gradient posters, and animated buttons, then copy React TSX or export straight to your Figma design system.",
  path: "/",
  keywords: [
    "figma to react", 
    "ui components for figma",
    "frontend developer components",
    "design engineer tools",
    "figma make to html",
    "figma make to design",
  ],
});

export default function HomePage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How does Zombie UI help with Figma to React and Figma Make workflows?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Every Zombie UI component includes an interactive studio playground where you can customize props and copy either self-contained React TSX code, live JSX snippets, or a compact Markdown HTML file tailored for Figma Make.",
        },
      },
      {
        "@type": "Question",
        name: "Can I paste Zombie UI components into a Figma design system?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Vector components like Silk Designs Card and Pixel Prompt Button include Copy SVG for Figma to paste editable vector layers, while shader and canvas components like Paper Burn, Heat Distortion, and Growth Poster support 1-click PNG clipboard export for Figma.",
        },
      },
      {
        "@type": "Question",
        name: "Do Zombie UI frontend developer components require extra npm dependencies?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Each component in Zombie UI is built with native React, TypeScript, WebGL1, 2D Canvas, or inline SVG with zero external animation or styling dependencies.",
        },
      },
    ],
  };

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${SITE_NAME} Components`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Silk Designs Card",
        url: `${SITE_URL}/playground/silk-designs-card`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Growth Poster",
        url: `${SITE_URL}/playground/growth-poster`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Paper Burn Button",
        url: `${SITE_URL}/playground/paper-burn`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: "Pixel Prompt Button",
        url: `${SITE_URL}/playground/pixel-prompt-button`,
      },
      {
        "@type": "ListItem",
        position: 5,
        name: "Heat Distortion Studio",
        url: `${SITE_URL}/playground/heat-distortion`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <CatalogClient />
    </>
  );
}
