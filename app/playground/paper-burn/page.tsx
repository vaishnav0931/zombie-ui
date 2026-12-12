import type { Metadata } from "next";
import PaperBurnPlaygroundClient from "./PaperBurnPlaygroundClient";
import { loadPaperBurnSource } from "@/lib/load-source";
import { createBreadcrumbJsonLd, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Paper Burn Button — WebGL Combustion & Ash Particle Button",
  description:
    "Press-and-hold React WebGL button that ignites with FBM ember edges, charred carbon, drifting ash particles, a built-in Restore button, and transparent PNG export for Figma.",
  path: "/playground/paper-burn",
  keywords: [
    "paper burn effect React",
    "WebGL dissolve shader button",
    "ash particle animation React",
    "hold to burn button",
  ],
});

export default function PaperBurnPlaygroundPage() {
  const sourceCode = loadPaperBurnSource();
  const breadcrumbJsonLd = createBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Paper Burn", path: "/playground/paper-burn" },
  ]);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PaperBurnPlaygroundClient sourceCode={sourceCode} />
    </>
  );
}
