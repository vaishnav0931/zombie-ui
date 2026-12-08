"use client";

import * as React from "react";

export type GrowthPosterColors = [string, string, string, string, string];

export interface GrowthPosterConfig {
  bands: number;
  slope: number;
  base: number;
  curve: number;
  start: number;
  blur: number;
  grain: number;
  text: number;
  colors: GrowthPosterColors;
  t1: string;
  t2: string;
  t3: string;
  t4: string;
  f1: string;
}

export const GROWTH_POSTER_THEMES: ReadonlyArray<{
  id: 0 | 1 | 2;
  label: string;
  colors: GrowthPosterColors;
}> = [
  {
    id: 0,
    label: "Color",
    colors: ["#14122b", "#2f7bf0", "#4cf04a", "#8fefff", "#fbfbfb"],
  },
  {
    id: 1,
    label: "Black & White",
    colors: ["#060606", "#3a3a3a", "#808080", "#c9c9c9", "#fbfbfb"],
  },
  {
    id: 2,
    label: "Inverted",
    colors: ["#fbfbfb", "#c9c9c9", "#808080", "#3a3a3a", "#060606"],
  },
];

export const DEFAULT_GROWTH_POSTER_CONFIG: GrowthPosterConfig = {
  bands: 22,
  slope: 0.22,
  base: 0.19,
  curve: 1.6,
  start: 0.1,
  blur: 5,
  grain: 24,
  text: 100,
  colors: [...GROWTH_POSTER_THEMES[0].colors] as GrowthPosterColors,
  t1: "Change",
  t2: "is inevitable -",
  t3: "Growth",
  t4: "is optional.",
  f1: "@DANNEUENHAUS",
};

export interface GrowthPosterHandle {
  exportPngBlob: () => Promise<Blob | null>;
  downloadPng: (filename?: string) => Promise<void>;
}

export function buildGrowthPosterUsageSnippet(
  config: GrowthPosterConfig
): string {
  const props: string[] = [];
  if (config.bands !== DEFAULT_GROWTH_POSTER_CONFIG.bands)
    props.push(`  bands={${config.bands}}`);
  if (config.slope !== DEFAULT_GROWTH_POSTER_CONFIG.slope)
    props.push(`  slope={${config.slope}}`);
  if (config.base !== DEFAULT_GROWTH_POSTER_CONFIG.base)
    props.push(`  base={${config.base}}`);
  if (config.curve !== DEFAULT_GROWTH_POSTER_CONFIG.curve)
    props.push(`  curve={${config.curve}}`);
  if (config.start !== DEFAULT_GROWTH_POSTER_CONFIG.start)
    props.push(`  start={${config.start}}`);
  if (config.blur !== DEFAULT_GROWTH_POSTER_CONFIG.blur)
    props.push(`  blur={${config.blur}}`);
  if (config.grain !== DEFAULT_GROWTH_POSTER_CONFIG.grain)
    props.push(`  grain={${config.grain}}`);
  if (config.text !== DEFAULT_GROWTH_POSTER_CONFIG.text)
    props.push(`  text={${config.text}}`);
  if (
    JSON.stringify(config.colors) !==
    JSON.stringify(DEFAULT_GROWTH_POSTER_CONFIG.colors)
  ) {
    props.push(`  colors={${JSON.stringify(config.colors)}}`);
  }
  if (config.t1 !== DEFAULT_GROWTH_POSTER_CONFIG.t1)
    props.push(`  t1=${JSON.stringify(config.t1)}`);
  if (config.t2 !== DEFAULT_GROWTH_POSTER_CONFIG.t2)
    props.push(`  t2=${JSON.stringify(config.t2)}`);
  if (config.t3 !== DEFAULT_GROWTH_POSTER_CONFIG.t3)
    props.push(`  t3=${JSON.stringify(config.t3)}`);
  if (config.t4 !== DEFAULT_GROWTH_POSTER_CONFIG.t4)
    props.push(`  t4=${JSON.stringify(config.t4)}`);
  if (config.f1 !== DEFAULT_GROWTH_POSTER_CONFIG.f1)
    props.push(`  f1=${JSON.stringify(config.f1)}`);

  if (props.length === 0) {
    return `<GrowthPoster />`;
  }
  return `<GrowthPoster\n${props.join("\n")}\n/>`;
}

export interface GrowthPosterProps extends Partial<GrowthPosterConfig> {
  /** Maximum width of the poster container in px (default 460) */
  maxWidth?: number;
  className?: string;
  style?: React.CSSProperties;
}

const CANVAS_W = 948;
const CANVAS_H = 1162;

export const GrowthPoster = React.forwardRef<
  GrowthPosterHandle,
  GrowthPosterProps
>(function GrowthPoster(
  {
    bands = DEFAULT_GROWTH_POSTER_CONFIG.bands,
    slope = DEFAULT_GROWTH_POSTER_CONFIG.slope,
    base = DEFAULT_GROWTH_POSTER_CONFIG.base,
    curve = DEFAULT_GROWTH_POSTER_CONFIG.curve,
    start = DEFAULT_GROWTH_POSTER_CONFIG.start,
    blur = DEFAULT_GROWTH_POSTER_CONFIG.blur,
    grain = DEFAULT_GROWTH_POSTER_CONFIG.grain,
    text = DEFAULT_GROWTH_POSTER_CONFIG.text,
    colors = DEFAULT_GROWTH_POSTER_CONFIG.colors,
    t1 = DEFAULT_GROWTH_POSTER_CONFIG.t1,
    t2 = DEFAULT_GROWTH_POSTER_CONFIG.t2,
    t3 = DEFAULT_GROWTH_POSTER_CONFIG.t3,
    t4 = DEFAULT_GROWTH_POSTER_CONFIG.t4,
    f1 = DEFAULT_GROWTH_POSTER_CONFIG.f1,
    maxWidth = 460,
    className,
    style,
  },
  ref
) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const noiseCanvasRef = React.useRef<HTMLCanvasElement | null>(null);

  const safeColors = React.useMemo<GrowthPosterColors>(
    () => [
      colors[0] ?? DEFAULT_GROWTH_POSTER_CONFIG.colors[0],
      colors[1] ?? DEFAULT_GROWTH_POSTER_CONFIG.colors[1],
      colors[2] ?? DEFAULT_GROWTH_POSTER_CONFIG.colors[2],
      colors[3] ?? DEFAULT_GROWTH_POSTER_CONFIG.colors[3],
      colors[4] ?? DEFAULT_GROWTH_POSTER_CONFIG.colors[4],
    ],
    [colors]
  );

  // Load Playfair Display + Inter once for crisp editorial italic serif
  React.useEffect(() => {
    if (typeof document === "undefined") return;
    const id = "growth-poster-fonts";
    if (!document.getElementById(id)) {
      const link = document.createElement("link");
      link.id = id;
      link.rel = "stylesheet";
      link.href =
        "https://fonts.googleapis.com/css2?family=Inter:wght@500;600&family=Playfair+Display:ital,wght@1,500&display=swap";
      document.head.appendChild(link);
    }
  }, []);

  const getNoiseCanvas = React.useCallback(() => {
    if (noiseCanvasRef.current) return noiseCanvasRef.current;
    const nz = document.createElement("canvas");
    nz.width = 256;
    nz.height = 256;
    const nctx = nz.getContext("2d");
    if (nctx) {
      const img = nctx.createImageData(256, 256);
      for (let i = 0; i < img.data.length; i += 4) {
        const v = Math.random() * 255;
        img.data[i] = v;
        img.data[i + 1] = v;
        img.data[i + 2] = v;
        img.data[i + 3] = 255;
      }
      nctx.putImageData(img, 0, 0);
    }
    noiseCanvasRef.current = nz;
    return nz;
  }, []);

  const drawCanvas = React.useCallback(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const W = CANVAS_W;
    const H = CANVAS_H;

    ctx.filter = "none";
    ctx.fillStyle = safeColors[4];
    ctx.fillRect(0, 0, W, H);

    ctx.filter = blur > 0 ? `blur(${blur}px)` : "none";

    const h = (H / Math.max(1, bands)) * 0.95;
    const sw = slope * W;
    const m = 60;
    const y0 = -sw * 0.6 - h * 2;
    const n = Math.ceil((H + sw * 1.6) / h) + 4;

    for (let j = 0; j < n; j++) {
      const y = y0 + j * h;
      const t = Math.max(0, Math.min(1.3, (y + sw * 0.5) / H));
      const ex = W * (base + 0.9 * Math.pow(t, curve));
      const sx = W * (start + 0.2 * Math.min(1, t));

      const grad = ctx.createLinearGradient(sx, 0, Math.max(sx + 50, ex), 0);
      grad.addColorStop(0, safeColors[0]);
      grad.addColorStop(0.28, safeColors[1]);
      grad.addColorStop(0.52, safeColors[2]);
      grad.addColorStop(0.78, safeColors[3]);
      grad.addColorStop(1, safeColors[4]);

      ctx.beginPath();
      ctx.moveTo(-m, y - m * slope);
      ctx.lineTo(W + m, y + (W + m) * slope);
      ctx.lineTo(W + m, y + h + (W + m) * slope + 2);
      ctx.lineTo(-m, y + h - m * slope + 2);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.strokeStyle = "rgba(10, 10, 50, 0.13)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-m, y + h - m * slope);
      ctx.lineTo(W + m, y + h + (W + m) * slope);
      ctx.stroke();
    }

    ctx.filter = "none";
    if (grain > 0) {
      const nz = getNoiseCanvas();
      const pattern = ctx.createPattern(nz, "repeat");
      if (pattern) {
        ctx.save();
        ctx.globalCompositeOperation = "overlay";
        ctx.globalAlpha = grain / 100;
        ctx.fillStyle = pattern;
        ctx.fillRect(0, 0, W, H);
        ctx.restore();
      }
    }
  }, [bands, base, blur, curve, getNoiseCanvas, grain, safeColors, slope, start]);

  React.useEffect(() => {
    drawCanvas();
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(drawCanvas).catch(() => {});
    }
  }, [drawCanvas]);

  const exportPngBlob = React.useCallback(async (): Promise<Blob | null> => {
    const cv = canvasRef.current;
    if (!cv) return null;

    if (typeof document !== "undefined" && document.fonts?.load) {
      await Promise.all([
        document.fonts.load('italic 500 40px "Playfair Display"'),
        document.fonts.load("600 40px Inter"),
      ]).catch(() => {});
    }

    const out = document.createElement("canvas");
    out.width = CANVAS_W;
    out.height = CANVAS_H;
    const ctx = out.getContext("2d");
    if (!ctx) return null;

    ctx.drawImage(cv, 0, 0);

    const u = CANVAS_W / 100;
    const k = text / 100;
    const X = CANVAS_W * 0.675;
    const serif = '"Playfair Display", Georgia, serif';
    const sans = "Inter, system-ui, sans-serif";

    ctx.fillStyle = "#0c0c14";
    ctx.textBaseline = "middle";

    const drawLine = (
      txt: string,
      fontTemplate: string,
      fs: number,
      xx: number,
      yy: number
    ) => {
      ctx.font = fontTemplate.replace("S", `${fs * k * u}px`);
      ctx.fillText(txt, xx, yy + 0.59 * fs * k * u);
    };

    let y = CANVAS_H * 0.45;
    drawLine(t1, `italic 500 S ${serif}`, 3.1, X, y);
    y += 3.658 * k * u;
    drawLine(t2, `600 S ${sans}`, 2.55, X, y);
    y += 3.009 * k * u + 1.2 * k * u;
    drawLine(t3, `italic 500 S ${serif}`, 3.1, X + 5.2 * k * u, y);
    y += 3.658 * k * u;
    drawLine(t4, `600 S ${sans}`, 2.55, X + 5.2 * k * u, y);

    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = safeColors[0] === "#fbfbfb" ? "#0c0c14" : "#ffffff";
    ctx.font = `600 ${1.45 * u}px ${sans}`;
    ctx.fillText(f1, CANVAS_W * 0.052, CANVAS_H - 3.1 * u - 0.2 * u);

    return new Promise((resolve) => out.toBlob(resolve, "image/png"));
  }, [f1, safeColors, t1, t2, t3, t4, text]);

  const downloadPng = React.useCallback(
    async (filename = "growth-poster.png") => {
      const blob = await exportPngBlob();
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);
    },
    [exportPngBlob]
  );

  React.useImperativeHandle(
    ref,
    () => ({
      exportPngBlob,
      downloadPng,
    }),
    [exportPngBlob, downloadPng]
  );

  const isInvertedLightCorner = safeColors[0].toLowerCase() === "#fbfbfb";

  return (
    <div
      className={className}
      style={{
        position: "relative",
        width: "100%",
        maxWidth,
        aspectRatio: "474 / 581",
        containerType: "inline-size",
        backgroundColor: "#fafafa",
        overflow: "hidden",
        boxShadow: "0 10px 40px rgba(0, 0, 0, 0.28)",
        borderRadius: 6,
        userSelect: "none",
        ...style,
      }}
    >
      <canvas
        ref={canvasRef}
        width={CANVAS_W}
        height={CANVAS_H}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          display: "block",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: "67.5%",
          top: "45%",
          lineHeight: 1.18,
          color: "#0c0c14",
          whiteSpace: "nowrap",
          fontSize: `${text}%`,
        }}
      >
        <i
          style={{
            fontFamily: '"Playfair Display", Georgia, serif',
            fontStyle: "italic",
            fontWeight: 500,
            fontSize: `${(3.1 * text) / 100}cqw`,
            display: "block",
          }}
        >
          {t1}
        </i>
        <span
          style={{
            fontFamily: "Inter, system-ui, sans-serif",
            fontWeight: 600,
            fontSize: `${(2.55 * text) / 100}cqw`,
            display: "block",
            letterSpacing: "-0.01em",
          }}
        >
          {t2}
        </span>
        <i
          style={{
            fontFamily: '"Playfair Display", Georgia, serif',
            fontStyle: "italic",
            fontWeight: 500,
            fontSize: `${(3.1 * text) / 100}cqw`,
            display: "block",
            margin: `${(1.2 * text) / 100}cqw 0 0 ${(5.2 * text) / 100}cqw`,
          }}
        >
          {t3}
        </i>
        <span
          style={{
            fontFamily: "Inter, system-ui, sans-serif",
            fontWeight: 600,
            fontSize: `${(2.55 * text) / 100}cqw`,
            display: "block",
            letterSpacing: "-0.01em",
            margin: `0 0 0 ${(5.2 * text) / 100}cqw`,
          }}
        >
          {t4}
        </span>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: "3.1cqw",
          left: "5.2%",
          fontFamily: "Inter, system-ui, sans-serif",
          fontSize: "1.45cqw",
          fontWeight: 600,
          letterSpacing: "0.02em",
          color: isInvertedLightCorner ? "#0c0c14" : "#ffffff",
        }}
      >
        {f1}
      </div>
    </div>
  );
});

export default GrowthPoster;
