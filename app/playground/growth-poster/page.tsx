import GrowthPosterPlaygroundClient from "./GrowthPosterPlaygroundClient";
import { loadGrowthPosterSource } from "@/lib/load-source";

export default function GrowthPosterPlaygroundPage() {
  const sourceCode = loadGrowthPosterSource();
  return <GrowthPosterPlaygroundClient sourceCode={sourceCode} />;
}
