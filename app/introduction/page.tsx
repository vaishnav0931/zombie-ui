import type { Metadata } from "next";
import { IntroductionClient } from "@/components/docs/IntroductionClient";
import { createBreadcrumbJsonLd, createPageMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Introduction & About Zombie UI — For Founders, Designers & Engineers",
  description:
    "Learn how startup founders, product designers, and engineers use Zombie UI to ship zero-dependency WebGL and SVG components across React, shadcn/ui, Figma, and Figma Make.",
  path: "/introduction",
  keywords: [
    "what is zombie ui",
    "about zombie ui",
    "ui components for founders",
    "startup ui kit",
    "product designer tools",
    "figma to react",
    "html to figma make",
    "shadcn to figma make",
    "design engineer tools",
  ],
});

export default function IntroductionPage() {
  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "Introduction & About Zombie UI",
    url: `${SITE_URL}/introduction`,
    description:
      "Zombie UI is an open-source MIT library of zero-dependency React, WebGL1, Canvas, and SVG components for Figma to React and Figma Make workflows.",
    mainEntity: {
      "@type": "SoftwareApplication",
      name: "Zombie UI",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web",
      license: "https://opensource.org/licenses/MIT",
      url: SITE_URL,
      codeRepository: "https://github.com/oneiroi-s/zombie-ui",
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is Zombie UI?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Zombie UI is an open-source (MIT) library of interactive React, WebGL1 fragment shader, 2D Canvas, and SVG components designed for Figma to React, shadcn to Figma Make, and HTML to Figma Make workflows.",
        },
      },
      {
        "@type": "Question",
        name: "Why do startup founders, designers, and engineers choose Zombie UI?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Founders ship memorable MVPs and landing pages faster without hiring a shader specialist, designers paste editable SVGs or HTML Markdown straight into Figma and Figma Make, and engineers copy zero-dependency React TSX into Next.js and shadcn/ui.",
        },
      },
      {
        "@type": "Question",
        name: "Do I need to install an npm package to use Zombie UI?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Every component is a single self-contained TSX file with zero external animation or UI dependencies. You copy or download the code directly into your project.",
        },
      },
      {
        "@type": "Question",
        name: "How does Zombie UI work with Figma Make?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Each component playground includes a 1-click Copy for Figma Make action that exports a compact Markdown (.md) specification containing a standalone index.html implementation ready to paste into Figma Make.",
        },
      },
    ],
  };

  const breadcrumbJsonLd = createBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Introduction", path: "/introduction" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <IntroductionClient />
    </>
  );
}
