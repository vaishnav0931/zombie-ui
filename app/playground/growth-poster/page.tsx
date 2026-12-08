import type { Metadata } from "next";
import GrowthPosterPlaygroundClient from "./GrowthPosterPlaygroundClient";
import { loadGrowthPosterSource } from "@/lib/load-source";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Growth Poster — Diagonal Gradient-Band Poster Generator",
  description:
    "Customize the 'Change is inevitable — Growth is optional.' diagonal gradient-band poster with Playfair Display & Inter typography, film grain, theme presets, and PNG export for Figma.",
  path: "/playground/growth-poster",
  keywords: [
    "gradient band poster generator",
    "HTML5 canvas poster React",
    "Change is inevitable Growth is optional",
    "editorial poster React component",
  ],
});

export default function GrowthPosterPlaygroundPage() {
  const sourceCode = loadGrowthPosterSource();
  return <GrowthPosterPlaygroundClient sourceCode={sourceCode} />;
}
