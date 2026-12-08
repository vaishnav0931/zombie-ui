"use client";

import * as React from "react";
import {
  buildGrowthPosterUsageSnippet,
  DEFAULT_GROWTH_POSTER_CONFIG,
  GrowthPoster,
  type GrowthPosterColors,
  type GrowthPosterConfig,
  type GrowthPosterHandle,
} from "@/components/ui/growth-poster";
import {
  GROWTH_POSTER_PRESETS,
  GrowthPosterControlPanel,
} from "@/components/studio/GrowthPosterControlPanel";
import {
  getStageButtonStyle,
  PlaygroundWorkspace,
} from "@/components/studio/PlaygroundWorkspace";
import { StudioHeaderButton } from "@/components/studio/StudioHeader";
import {
  buildFigmaMakePrompt,
  copyImageBlobToClipboard,
  copyTextToClipboard,
} from "@/lib/figma-export";
import { trackComponentButton } from "@/lib/analytics";

function hslToHex(hsl: string): string {
  if (typeof document === "undefined") return "#2f7bf0";
  const ctx = document.createElement("canvas").getContext("2d");
  if (!ctx) return "#2f7bf0";
  ctx.fillStyle = hsl;
  return ctx.fillStyle;
}

export default function GrowthPosterPlaygroundClient({
  sourceCode,
}: {
  sourceCode: string;
}) {
  const [config, setConfig] = React.useState<GrowthPosterConfig>(
    DEFAULT_GROWTH_POSTER_CONFIG
  );
  const [activePresetId, setActivePresetId] = React.useState("aurora-color");
  const [statusMsg, setStatusMsg] = React.useState<string | null>(null);

  const posterRef = React.useRef<GrowthPosterHandle | null>(null);
  const statusTimer = React.useRef<number | null>(null);

  const patch = React.useCallback((partial: Partial<GrowthPosterConfig>) => {
    setActivePresetId("");
    setConfig((prev) => ({ ...prev, ...partial }));
  }, []);

  const flashStatus = React.useCallback((msg: string) => {
    setStatusMsg(msg);
    if (statusTimer.current) window.clearTimeout(statusTimer.current);
    statusTimer.current = window.setTimeout(() => setStatusMsg(null), 2400);
  }, []);

  React.useEffect(() => {
    return () => {
      if (statusTimer.current) window.clearTimeout(statusTimer.current);
    };
  }, []);

  const usageSnippet = React.useMemo(
    () => buildGrowthPosterUsageSnippet(config),
    [config]
  );

  const resetAll = React.useCallback(() => {
    setActivePresetId("aurora-color");
    setConfig(DEFAULT_GROWTH_POSTER_CONFIG);
  }, []);

  const applyPreset = (presetId: string) => {
    const found = GROWTH_POSTER_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    setActivePresetId(found.id);
    setConfig({
      ...DEFAULT_GROWTH_POSTER_CONFIG,
      ...found.values,
      colors: [
        ...(found.values.colors ?? DEFAULT_GROWTH_POSTER_CONFIG.colors),
      ] as GrowthPosterColors,
    });
  };

  const handleRandomize = React.useCallback(() => {
    const h = Math.random() * 360;
    const nextColors = [
      hslToHex(`hsl(${h},50%,10%)`),
      hslToHex(`hsl(${h + 20},90%,55%)`),
      hslToHex(`hsl(${h + 110},90%,55%)`),
      hslToHex(`hsl(${h + 150},90%,80%)`),
      "#fbfbfb",
    ] as GrowthPosterColors;

    setActivePresetId("");
    setConfig((prev) => ({
      ...prev,
      colors: nextColors,
      curve: +(1 + Math.random() * 1.5).toFixed(2),
      slope: +(0.1 + Math.random() * 0.3).toFixed(2),
    }));
    flashStatus("Randomized poster bands");
  }, [flashStatus]);

  const handleCopyJsx = async () => {
    const ok = await copyTextToClipboard(usageSnippet);
    flashStatus(ok ? "Copied live JSX snippet" : "Clipboard blocked");
  };

  const handleCopyTsx = async () => {
    const ok = await copyTextToClipboard(sourceCode);
    flashStatus(ok ? "Copied component TSX" : "Clipboard blocked");
  };

  const handleCopyFigmaPng = async () => {
    trackComponentButton("growth-poster", "copy_figma_png", {
      source: "playground",
    });
    const blob = await posterRef.current?.exportPngBlob();
    if (!blob) {
      flashStatus("Canvas unavailable");
      return;
    }
    const res = await copyImageBlobToClipboard(blob);
    flashStatus(
      res.ok ? "Copied PNG — Ctrl+V in Figma" : res.error || "Clipboard blocked"
    );
  };

  const handleCopyFigmaMake = async () => {
    trackComponentButton("growth-poster", "copy_figma_make", {
      source: "playground",
    });
    const prompt = buildFigmaMakePrompt({
      componentName: "GrowthPoster",
      usageSnippet,
      sourceCode,
    });
    const ok = await copyTextToClipboard(prompt);
    flashStatus(
      ok
        ? "Copied for Figma Make — Paste into Figma Make"
        : "Clipboard blocked"
    );
  };

  return (
    <PlaygroundWorkspace
      activeHref="/playground/growth-poster"
      presets={GROWTH_POSTER_PRESETS}
      activePresetId={activePresetId}
      onSelectPreset={applyPreset}
      statusMsg={statusMsg}
      usageSnippet={usageSnippet}
      sourceCode={sourceCode}
      onCopyJsx={handleCopyJsx}
      onCopyTsx={handleCopyTsx}
      onResetAll={resetAll}
      headerActions={
        <>
          <StudioHeaderButton onClick={handleCopyFigmaPng}>
            Copy PNG for Figma
          </StudioHeaderButton>
          <StudioHeaderButton onClick={handleCopyFigmaMake} active>
            Copy for Figma Make
          </StudioHeaderButton>
        </>
      }
      stageContent={<GrowthPoster ref={posterRef} {...config} maxWidth={440} />}
      stageActions={(backdrop) => (
        <>
          <button
            type="button"
            onClick={() => {
              trackComponentButton("growth-poster", "randomize", {
                source: "playground",
              });
              handleRandomize();
            }}
            style={getStageButtonStyle(backdrop, false)}
          >
            Randomize
          </button>
          <button
            type="button"
            onClick={() => {
              trackComponentButton("growth-poster", "download_png", {
                source: "playground",
              });
              posterRef.current?.downloadPng("growth-poster.png");
            }}
            style={getStageButtonStyle(backdrop, false)}
          >
            Download PNG
          </button>
        </>
      )}
      stageNote="Adjust diagonal gradient bands, softness, grain, palette, or copy in the inspector"
      panel={
        <GrowthPosterControlPanel
          config={config}
          onPatch={patch}
          onRandomize={handleRandomize}
          onResetAll={resetAll}
          width={320}
        />
      }
    />
  );
}
