"use client";

import * as React from "react";
import {
  DEFAULT_GROWTH_POSTER_CONFIG,
  GROWTH_POSTER_THEMES,
  type GrowthPosterColors,
  type GrowthPosterConfig,
} from "@/components/ui/growth-poster";
import {
  StudioColorRow,
  StudioPanel,
  StudioSection,
  StudioSlider,
  StudioTextarea,
} from "@/components/studio/StudioControls";

export const GROWTH_POSTER_PRESETS: ReadonlyArray<{
  id: string;
  name: string;
  accent: string;
  values: Partial<GrowthPosterConfig>;
}> = [
  {
    id: "aurora-color",
    name: "Color",
    accent: "#4cf04a",
    values: {
      ...DEFAULT_GROWTH_POSTER_CONFIG,
      colors: [...GROWTH_POSTER_THEMES[0].colors] as GrowthPosterColors,
    },
  },
  {
    id: "monochrome-bw",
    name: "Black & White",
    accent: "#808080",
    values: {
      colors: [...GROWTH_POSTER_THEMES[1].colors] as GrowthPosterColors,
    },
  },
  {
    id: "inverted-ink",
    name: "Inverted",
    accent: "#d4d4d8",
    values: {
      colors: [...GROWTH_POSTER_THEMES[2].colors] as GrowthPosterColors,
    },
  },
];

const COLOR_LABELS = [
  { key: 0, label: "Dark", hint: "Deep anchor stop on the left edge of each band" },
  { key: 1, label: "Blue", hint: "Mid-left chromatic band stop" },
  { key: 2, label: "Green", hint: "Center luminance band stop" },
  { key: 3, label: "Cyan", hint: "Highlight transition stop before the light edge" },
  { key: 4, label: "Light", hint: "Canvas background and right-side fade stop" },
] as const;

export function GrowthPosterControlPanel({
  config,
  onPatch,
  onRandomize,
  onResetAll,
  width = 320,
}: {
  config: GrowthPosterConfig;
  onPatch: (partial: Partial<GrowthPosterConfig>) => void;
  onRandomize: () => void;
  onResetAll: () => void;
  width?: number;
}) {
  const setColorAt = (idx: number, hex: string) => {
    const next = [...config.colors] as GrowthPosterColors;
    next[idx] = hex;
    onPatch({ colors: next });
  };

  return (
    <StudioPanel title="Growth Poster" onResetAll={onResetAll} width={width}>
      <StudioSection
        title="Bands & geometry"
        onReset={() =>
          onPatch({
            bands: DEFAULT_GROWTH_POSTER_CONFIG.bands,
            slope: DEFAULT_GROWTH_POSTER_CONFIG.slope,
            base: DEFAULT_GROWTH_POSTER_CONFIG.base,
            curve: DEFAULT_GROWTH_POSTER_CONFIG.curve,
            start: DEFAULT_GROWTH_POSTER_CONFIG.start,
            blur: DEFAULT_GROWTH_POSTER_CONFIG.blur,
            grain: DEFAULT_GROWTH_POSTER_CONFIG.grain,
            text: DEFAULT_GROWTH_POSTER_CONFIG.text,
          })
        }
      >
        <StudioSlider
          label="Bands"
          hint="Number of diagonal gradient bands across the poster"
          value={config.bands}
          min={8}
          max={40}
          step={1}
          onChange={(bands) => onPatch({ bands })}
        />
        <StudioSlider
          label="Slope"
          hint="Diagonal tilt angle of each gradient band"
          value={config.slope}
          min={0}
          max={0.5}
          step={0.01}
          formatValue={(v) => v.toFixed(2)}
          onChange={(slope) => onPatch({ slope })}
        />
        <StudioSlider
          label="Spread"
          hint="Base horizontal reach of the gradient bands"
          value={config.base}
          min={0.05}
          max={0.6}
          step={0.01}
          formatValue={(v) => v.toFixed(2)}
          onChange={(base) => onPatch({ base })}
        />
        <StudioSlider
          label="Curve"
          hint="Power-curve sweep from top to bottom"
          value={config.curve}
          min={0.6}
          max={3}
          step={0.05}
          formatValue={(v) => v.toFixed(2)}
          onChange={(curve) => onPatch({ curve })}
        />
        <StudioSlider
          label="Dark width"
          hint="Horizontal offset before the gradient begins"
          value={config.start}
          min={0}
          max={0.4}
          step={0.01}
          formatValue={(v) => v.toFixed(2)}
          onChange={(start) => onPatch({ start })}
        />
        <StudioSlider
          label="Softness"
          hint="Gaussian blur applied across band edges"
          value={config.blur}
          min={0}
          max={18}
          step={0.5}
          unit="px"
          formatValue={(v) => v.toFixed(1)}
          onChange={(blur) => onPatch({ blur })}
        />
        <StudioSlider
          label="Grain"
          hint="Film grain overlay opacity"
          value={config.grain}
          min={0}
          max={60}
          step={1}
          onChange={(grain) => onPatch({ grain })}
        />
        <StudioSlider
          label="Text size"
          hint="Scale percentage of the editorial headline"
          value={config.text}
          min={60}
          max={160}
          step={1}
          unit="%"
          onChange={(text) => onPatch({ text })}
        />
      </StudioSection>

      <StudioSection
        title="Colors & theme"
        onReset={() =>
          onPatch({
            colors: [...DEFAULT_GROWTH_POSTER_CONFIG.colors] as GrowthPosterColors,
          })
        }
      >
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }}>
          {GROWTH_POSTER_THEMES.map((th) => (
            <button
              key={th.id}
              type="button"
              onClick={() =>
                onPatch({ colors: [...th.colors] as GrowthPosterColors })
              }
              style={{
                height: 28,
                padding: "0 6px",
                borderRadius: 6,
                backgroundColor: "#24242a",
                borderWidth: 1,
                borderStyle: "solid",
                borderColor: "#32323c",
                color: "#e4e4e7",
                fontSize: 11,
                fontWeight: 500,
                cursor: "pointer",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {th.label}
            </button>
          ))}
        </div>

        {COLOR_LABELS.map((c) => (
          <StudioColorRow
            key={c.key}
            label={c.label}
            hint={c.hint}
            value={config.colors[c.key]}
            onChange={(hex) => setColorAt(c.key, hex)}
            onClear={() =>
              setColorAt(c.key, DEFAULT_GROWTH_POSTER_CONFIG.colors[c.key])
            }
          />
        ))}

        <div style={{ display: "flex", gap: 8, paddingTop: 4 }}>
          <button
            type="button"
            onClick={onRandomize}
            style={{
              flex: 1,
              height: 30,
              padding: "0 10px",
              borderRadius: 6,
              backgroundColor: "#24242a",
              borderWidth: 1,
              borderStyle: "solid",
              borderColor: "#32323c",
              color: "#ececf0",
              fontSize: 12,
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            Randomize
          </button>
          <button
            type="button"
            onClick={onResetAll}
            style={{
              height: 30,
              padding: "0 12px",
              borderRadius: 6,
              backgroundColor: "#18181c",
              borderWidth: 1,
              borderStyle: "solid",
              borderColor: "#2e2e36",
              color: "#a1a1aa",
              fontSize: 12,
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            Reset
          </button>
        </div>
      </StudioSection>

      <StudioSection
        title="Poster copy"
        onReset={() =>
          onPatch({
            t1: DEFAULT_GROWTH_POSTER_CONFIG.t1,
            t2: DEFAULT_GROWTH_POSTER_CONFIG.t2,
            t3: DEFAULT_GROWTH_POSTER_CONFIG.t3,
            t4: DEFAULT_GROWTH_POSTER_CONFIG.t4,
            f1: DEFAULT_GROWTH_POSTER_CONFIG.f1,
          })
        }
      >
        <StudioTextarea
          label="Line 1 (Italic Serif)"
          rows={1}
          value={config.t1}
          onChange={(t1) => onPatch({ t1: t1.replace(/\n/g, " ") })}
        />
        <StudioTextarea
          label="Line 2 (Sans)"
          rows={1}
          value={config.t2}
          onChange={(t2) => onPatch({ t2: t2.replace(/\n/g, " ") })}
        />
        <StudioTextarea
          label="Line 3 (Italic Serif)"
          rows={1}
          value={config.t3}
          onChange={(t3) => onPatch({ t3: t3.replace(/\n/g, " ") })}
        />
        <StudioTextarea
          label="Line 4 (Sans)"
          rows={1}
          value={config.t4}
          onChange={(t4) => onPatch({ t4: t4.replace(/\n/g, " ") })}
        />
        <StudioTextarea
          label="Footer handle"
          rows={1}
          value={config.f1}
          onChange={(f1) => onPatch({ f1: f1.replace(/\n/g, " ") })}
        />
      </StudioSection>
    </StudioPanel>
  );
}
