"use client";

import * as React from "react";
import Link from "next/link";
import { copyTextToClipboard } from "@/lib/figma-export";
import { DocsLeftSidebar } from "@/components/studio/DocsLeftSidebar";

const QUICK_START_TSX = `import { SilkDesignsCard } from "@/components/ui/silk-designs-card";
import { PaperBurn } from "@/components/ui/paper-burn";

export default function Demo() {
  return (
    <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
      <SilkDesignsCard speed={0.55} foldScale={2.35} relief={1.45} />
      <PaperBurn label="Hold to burn" holdDuration={1400} />
    </div>
  );
}`;

const FIGMA_MAKE_EXAMPLE = `# SilkDesignsCard — Standalone HTML for Figma Make

## Configured Props Reference
\`\`\`tsx
<SilkDesignsCard speed={0.55} foldScale={2.35} relief={1.45} />
\`\`\`

## Standalone \`index.html\`
\`\`\`html
<!-- Self-contained HTML + CSS + JS ready to paste into Figma Make -->
\`\`\``;

type GuideTrack = "react" | "figma-make";

export function DocsClient({ initialGuide = "react" }: { initialGuide?: GuideTrack }) {
  const [activeGuide, setActiveGuide] = React.useState<GuideTrack>(initialGuide);
  const [activeToc, setActiveToc] = React.useState("introduction");
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null);

  React.useEffect(() => {
    setActiveGuide(initialGuide);
  }, [initialGuide]);

  const handleCopy = async (text: string, key: string) => {
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    }
  };

  const handleSwitchGuide = (guide: GuideTrack) => {
    setActiveGuide(guide);
    setActiveToc("introduction");
  };

  const tocItems =
    activeGuide === "react"
      ? [
          { id: "introduction", label: "Introduction" },
          { id: "installation", label: "Installation" },
          { id: "usage", label: "Usage & Props" },
          { id: "accessibility", label: "Accessibility & Performance" },
          { id: "components-index", label: "Component Index" },
        ]
      : [
          { id: "introduction", label: "Introduction" },
          { id: "installation", label: "Exporting for Figma Make" },
          { id: "usage", label: "Figma Make & Canvas Workflow" },
          { id: "figma-make-format", label: "Markdown (.md) Output" },
          { id: "components-index", label: "Component Index" },
        ];

  return (
    <div className="docs-shell">
      <style>{`
        .docs-shell {
          min-height: 100vh;
          background-color: #09090b;
          color: #f4f4f5;
          display: flex;
          flex-direction: column;
          font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        }

        .docs-grid {
          flex: 1;
          display: grid;
          grid-template-columns: 244px minmax(0, 1fr) 216px;
          max-width: 1480px;
          width: 100%;
          margin: 0 auto;
        }

        .docs-left {
          border-right: 1px solid #1e1e24;
          padding: 16px 12px 32px;
          position: sticky;
          top: 0;
          height: 100vh;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 18px;
          background-color: #09090b;
        }

        .docs-center {
          min-width: 0;
          width: 100%;
          margin: 0 auto;
          padding: 32px 44px 96px;
          display: flex;
          flex-direction: column;
          gap: 36px;
          max-width: 860px;
        }

        .docs-right {
          padding: 28px 18px;
          position: sticky;
          top: 0;
          height: 100vh;
          overflow-y: auto;
        }

        .docs-section-label {
          font-size: 10.5px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #71717a;
          padding: 0 10px;
          margin-bottom: 6px;
        }

        .docs-nav-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          padding: 7px 10px;
          border-radius: 7px;
          font-size: 13px;
          font-weight: 500;
          color: #a1a1aa;
          text-decoration: none;
          transition: background-color 120ms ease, color 120ms ease;
        }

        .docs-nav-item:hover {
          background-color: #141418;
          color: #f4f4f5;
        }

        .docs-nav-item[data-active="true"] {
          background-color: #18181d;
          color: #ffffff;
        }

        .docs-new-badge {
          font-size: 10.5px;
          font-weight: 600;
          padding: 1px 7px;
          border-radius: 9999px;
          background-color: rgba(250, 204, 21, 0.16);
          color: #facc15;
          border: 1px solid rgba(250, 204, 21, 0.32);
        }

        .docs-h2 {
          margin: 0;
          font-size: 21px;
          font-weight: 600;
          letter-spacing: -0.02em;
          color: #f4f4f5;
        }

        .docs-p {
          margin: 0;
          font-size: 14.5px;
          line-height: 1.7;
          color: #a1a1aa;
        }

        .docs-code-card {
          border-radius: 10px;
          border: 1px solid #222229;
          background-color: #0e0e12;
          overflow: hidden;
        }

        .docs-code-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 9px 14px;
          border-bottom: 1px solid #1e1e25;
          background-color: #111116;
          font-size: 12px;
          color: #a1a1aa;
        }

        .docs-code-pre {
          margin: 0;
          padding: 14px 16px;
          overflow-x: auto;
          font-family: var(--font-mono);
          font-size: 12.5px;
          line-height: 1.6;
          color: #e4e4e7;
        }

        .docs-callout {
          padding: 14px 16px;
          border-radius: 10px;
          border: 1px solid rgba(250, 204, 21, 0.28);
          background-color: rgba(250, 204, 21, 0.06);
          font-size: 13.5px;
          line-height: 1.6;
          color: #e4e4e7;
        }

        .docs-grid-2 {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px;
        }

        @media (max-width: 680px) {
          .docs-grid-2 {
            grid-template-columns: 1fr;
          }
        }

        .docs-mini-card {
          padding: 16px;
          border-radius: 10px;
          border: 1px solid #222229;
          background-color: #111115;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .docs-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 13px;
        }

        .docs-table th {
          text-align: left;
          padding: 10px 14px;
          font-size: 11.5px;
          font-weight: 600;
          color: #8b8b97;
          border-bottom: 1px solid #24242b;
        }

        .docs-table td {
          padding: 11px 14px;
          border-bottom: 1px solid #1b1b22;
          color: #d4d4d8;
          vertical-align: top;
        }

        .docs-toc-list {
          display: flex;
          flex-direction: column;
          border-left: 1px solid #24242b;
        }

        .docs-toc-link {
          padding: 6px 14px;
          font-size: 12.5px;
          color: #8b8b97;
          text-decoration: none;
          border-left: 2px solid transparent;
          margin-left: -1px;
        }

        .docs-toc-link[data-active="true"] {
          color: #facc15;
          font-weight: 500;
          border-left-color: #facc15;
        }

        .docs-guide-tabs {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px;
          border-radius: 10px;
          border: 1px solid #24242b;
          background-color: #111115;
          align-self: flex-start;
        }

        .docs-guide-tab {
          height: 34px;
          padding: 0 14px;
          border-radius: 7px;
          border: 1px solid transparent;
          background: transparent;
          color: #a1a1aa;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: background-color 120ms ease, color 120ms ease, border-color 120ms ease;
        }

        .docs-guide-tab:hover {
          color: #f4f4f5;
        }

        .docs-guide-tab[data-active="true"] {
          background-color: rgba(250, 204, 21, 0.14);
          border-color: rgba(250, 204, 21, 0.36);
          color: #facc15;
          font-weight: 600;
        }

        @media (max-width: 1120px) {
          .docs-grid {
            grid-template-columns: 220px minmax(0, 1fr);
          }
          .docs-right {
            display: none;
          }
        }

        @media (max-width: 780px) {
          .docs-grid {
            grid-template-columns: 1fr;
          }
          .docs-left {
            position: static;
            height: auto;
            border-right: none;
            border-bottom: 1px solid #1e1e24;
          }
          .docs-center {
            padding: 22px 16px 64px;
          }
        }
      `}</style>

      <div className="docs-grid">
        <DocsLeftSidebar
          activeHref={activeGuide === "figma-make" ? "/docs/figma-make" : "/docs/react"}
        />

        {/* CENTER DOCUMENTATION */}
        <main className="docs-center">
          <section id="introduction" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#facc15" }}>
              DOCUMENTATION
            </div>
            <h1
              style={{
                margin: 0,
                fontSize: 32,
                fontWeight: 600,
                letterSpacing: "-0.025em",
                color: "#f4f4f5",
              }}
            >
              Zombie UI Documentation
            </h1>
            <p className="docs-p">
              Zombie UI is an open-source collection of interactive React
              components, WebGL1 fragment shaders, and design engineer tools
              built for{" "}
              <strong style={{ color: "#f4f4f5" }}>Figma to React</strong> and{" "}
              <strong style={{ color: "#f4f4f5" }}>HTML to Figma Make</strong>{" "}
              workflows. Every component is self-contained with zero external
              animation or UI package dependencies.
            </p>
            <div className="docs-callout">
              <strong style={{ color: "#fde047" }}>No package lock-in:</strong>{" "}
              You never install a black-box npm library. Choose your target
              workflow below — copy TSX for React/Next.js or copy standalone HTML
              Markdown for Figma Make.
            </div>

            <div className="docs-guide-tabs" role="tablist" aria-label="Documentation track">
              <button
                type="button"
                role="tab"
                aria-selected={activeGuide === "react"}
                data-active={activeGuide === "react"}
                className="docs-guide-tab"
                onClick={() => handleSwitchGuide("react")}
              >
                React / Next.js
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeGuide === "figma-make"}
                data-active={activeGuide === "figma-make"}
                className="docs-guide-tab"
                onClick={() => handleSwitchGuide("figma-make")}
              >
                Figma Make
              </button>
            </div>
          </section>

          {activeGuide === "react" ? (
            <>
              <section id="installation" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <h2 className="docs-h2">Installation (React &amp; Next.js)</h2>
                <p className="docs-p">
                  Zombie UI components have zero external animation or UI
                  library dependencies. Open any playground, customize the
                  parameters in the <code style={{ color: "#fde047" }}>Props</code>{" "}
                  panel, and click{" "}
                  <strong style={{ color: "#f4f4f5" }}>Copy TSX</strong> or{" "}
                  <strong style={{ color: "#f4f4f5" }}>Download TSX</strong> to
                  drop the file into{" "}
                  <code style={{ color: "#fde047" }}>components/ui/</code> in your
                  Next.js, Vite, or React app.
                </p>
                <div className="docs-grid-2">
                  <div className="docs-mini-card">
                    <div style={{ fontSize: 14, fontWeight: 600, color: "#f4f4f5" }}>
                      1. Copy or Download TSX
                    </div>
                    <p className="docs-p" style={{ fontSize: 13 }}>
                      Each component is a single self-contained{" "}
                      <code>.tsx</code> file with inline types, WebGL/SVG logic,
                      and styles.
                    </p>
                  </div>
                  <div className="docs-mini-card">
                    <div style={{ fontSize: 14, fontWeight: 600, color: "#f4f4f5" }}>
                      2. Drop into components/ui/
                    </div>
                    <p className="docs-p" style={{ fontSize: 13 }}>
                      Compatible with React 18 &amp; 19, Next.js App Router (
                      <code>&quot;use client&quot;</code>), and TypeScript strict
                      mode.
                    </p>
                  </div>
                </div>
              </section>

              <section id="usage" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <h2 className="docs-h2">Usage &amp; Props</h2>
                <p className="docs-p">
                  Import the component directly from{" "}
                  <code style={{ color: "#fde047" }}>@/components/ui/</code> and
                  pass props generated from the live playground.
                </p>

                <div className="docs-code-card">
                  <div className="docs-code-head">
                    <span>Example usage in React / Next.js</span>
                    <button
                      type="button"
                      onClick={() => handleCopy(QUICK_START_TSX, "quickstart")}
                      style={{
                        height: 25,
                        padding: "0 9px",
                        borderRadius: 6,
                        border: "1px solid #272730",
                        backgroundColor: "#141418",
                        color: copiedKey === "quickstart" ? "#facc15" : "#d4d4d8",
                        fontSize: 11.5,
                        cursor: "pointer",
                      }}
                    >
                      {copiedKey === "quickstart" ? "Copied" : "Copy JSX"}
                    </button>
                  </div>
                  <pre className="docs-code-pre">
                    <code>{QUICK_START_TSX}</code>
                  </pre>
                </div>
              </section>

              <section id="accessibility" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <h2 className="docs-h2">Accessibility &amp; Performance</h2>
                <p className="docs-p">
                  Components respect <code>prefers-reduced-motion: reduce</code>{" "}
                  by rendering static frames and skipping tilt or count-up motion
                  when requested by the OS. WebGL shaders include CSS gradient
                  fallbacks when WebGL contexts are unavailable, and interactive
                  elements preserve keyboard focusability with visible focus
                  rings.
                </p>
              </section>

              <section id="components-index" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <h2 className="docs-h2">React Component Index</h2>
                <div className="docs-code-card">
                  <table className="docs-table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Engine</th>
                        <th>Target File</th>
                        <th>Playground</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600 }}>Silk Designs Card</td>
                        <td>WebGL1 fBm + SVG</td>
                        <td><code>components/ui/silk-designs-card.tsx</code></td>
                        <td>
                          <Link href="/playground/silk-designs-card" style={{ color: "#facc15" }}>
                            Open &rarr;
                          </Link>
                        </td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600 }}>Growth Poster</td>
                        <td>2D Canvas + Type</td>
                        <td><code>components/ui/growth-poster.tsx</code></td>
                        <td>
                          <Link href="/playground/growth-poster" style={{ color: "#facc15" }}>
                            Open &rarr;
                          </Link>
                        </td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600 }}>Paper Burn</td>
                        <td>WebGL1 + Ash Particles</td>
                        <td><code>components/ui/paper-burn.tsx</code></td>
                        <td>
                          <Link href="/playground/paper-burn" style={{ color: "#facc15" }}>
                            Open &rarr;
                          </Link>
                        </td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600 }}>Pixel Prompt Button</td>
                        <td>Animated SVG Mosaic</td>
                        <td><code>components/ui/pixel-prompt-button.tsx</code></td>
                        <td>
                          <Link href="/playground/pixel-prompt-button" style={{ color: "#facc15" }}>
                            Open &rarr;
                          </Link>
                        </td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600 }}>Heat Distortion</td>
                        <td>WebGL1 Refraction</td>
                        <td><code>components/ui/heat-distortion.tsx</code></td>
                        <td>
                          <Link href="/playground/heat-distortion" style={{ color: "#facc15" }}>
                            Open &rarr;
                          </Link>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>
            </>
          ) : (
            <>
              <section id="installation" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <h2 className="docs-h2">Exporting for Figma Make</h2>
                <p className="docs-p">
                  Large React shader files (such as <code>paper-burn.tsx</code>{" "}
                  at 62 KB) can exceed single-paste prompt limits in Figma Make.
                  Every Zombie UI playground includes a{" "}
                  <strong style={{ color: "#f4f4f5" }}>Copy for Figma Make</strong>{" "}
                  action that generates a compact Markdown (<code>.md</code>)
                  specification containing a standalone <code>index.html</code>{" "}
                  ready to paste.
                </p>
                <div className="docs-grid-2">
                  <div className="docs-mini-card">
                    <div style={{ fontSize: 14, fontWeight: 600, color: "#f4f4f5" }}>
                      Copy SVG for Figma (Editable Vectors)
                    </div>
                    <p className="docs-p" style={{ fontSize: 13 }}>
                      Available on <strong>Silk Designs Card</strong> and{" "}
                      <strong>Pixel Prompt Button</strong>. Copies layered SVG
                      frames, clipped gradients, paths, and editable{" "}
                      <code>&lt;text&gt;</code> nodes. Press{" "}
                      <code>Ctrl+V</code> / <code>Cmd+V</code> in Figma to edit
                      layers natively.
                    </p>
                  </div>
                  <div className="docs-mini-card">
                    <div style={{ fontSize: 14, fontWeight: 600, color: "#f4f4f5" }}>
                      Copy PNG for Figma (WebGL &amp; Canvas)
                    </div>
                    <p className="docs-p" style={{ fontSize: 13 }}>
                      Available on <strong>Growth Poster</strong>,{" "}
                      <strong>Paper Burn</strong>, and{" "}
                      <strong>Heat Distortion</strong>. Captures a crisp
                      high-res PNG snapshot (with transparent cutouts on Paper
                      Burn) straight to your clipboard.
                    </p>
                  </div>
                </div>
              </section>

              <section id="usage" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <h2 className="docs-h2">Figma Make &amp; Canvas Workflow</h2>
                <p className="docs-p">
                  Use Zombie UI to bridge{" "}
                  <strong style={{ color: "#f4f4f5" }}>HTML to Figma Make</strong>{" "}
                  and{" "}
                  <strong style={{ color: "#f4f4f5" }}>
                    React to Figma Make
                  </strong>{" "}
                  in two steps:
                </p>
                <div className="docs-grid-2">
                  <div className="docs-mini-card">
                    <div style={{ fontSize: 14, fontWeight: 600, color: "#f4f4f5" }}>
                      1. Tune Props in Playground
                    </div>
                    <p className="docs-p" style={{ fontSize: 13 }}>
                      Adjust colors, speed, fold scale, or distortion live, then
                      click <strong>Copy for Figma Make</strong> in the top bar.
                    </p>
                  </div>
                  <div className="docs-mini-card">
                    <div style={{ fontSize: 14, fontWeight: 600, color: "#f4f4f5" }}>
                      2. Paste into Figma Make
                    </div>
                    <p className="docs-p" style={{ fontSize: 13 }}>
                      Paste the generated <code>.md</code> specification directly
                      into Figma Make to render the live HTML/CSS/WebGL
                      component without external packages.
                    </p>
                  </div>
                </div>
              </section>

              <section id="figma-make-format" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <h2 className="docs-h2">Markdown (`.md`) Output Structure</h2>
                <p className="docs-p">
                  Each exported specification includes your active prop
                  configuration and a self-contained <code>index.html</code>{" "}
                  block.
                </p>

                <div className="docs-code-card">
                  <div className="docs-code-head">
                    <span>Figma Make Markdown (.md) Output Structure</span>
                    <button
                      type="button"
                      onClick={() => handleCopy(FIGMA_MAKE_EXAMPLE, "figmamake")}
                      style={{
                        height: 25,
                        padding: "0 9px",
                        borderRadius: 6,
                        border: "1px solid #272730",
                        backgroundColor: "#141418",
                        color: copiedKey === "figmamake" ? "#facc15" : "#d4d4d8",
                        fontSize: 11.5,
                        cursor: "pointer",
                      }}
                    >
                      {copiedKey === "figmamake" ? "Copied" : "Copy sample"}
                    </button>
                  </div>
                  <pre className="docs-code-pre">
                    <code>{FIGMA_MAKE_EXAMPLE}</code>
                  </pre>
                </div>
              </section>

              <section id="components-index" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <h2 className="docs-h2">Figma &amp; Figma Make Export Matrix</h2>
                <div className="docs-code-card">
                  <table className="docs-table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Figma Canvas Export</th>
                        <th>Figma Make Export</th>
                        <th>Playground</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600 }}>Silk Designs Card</td>
                        <td>Editable SVG Elements</td>
                        <td>HTML <code>.md</code></td>
                        <td>
                          <Link href="/playground/silk-designs-card" style={{ color: "#facc15" }}>
                            Open &rarr;
                          </Link>
                        </td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600 }}>Growth Poster</td>
                        <td>High-res PNG</td>
                        <td>HTML <code>.md</code></td>
                        <td>
                          <Link href="/playground/growth-poster" style={{ color: "#facc15" }}>
                            Open &rarr;
                          </Link>
                        </td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600 }}>Paper Burn</td>
                        <td>Transparent PNG</td>
                        <td>HTML <code>.md</code></td>
                        <td>
                          <Link href="/playground/paper-burn" style={{ color: "#facc15" }}>
                            Open &rarr;
                          </Link>
                        </td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600 }}>Pixel Prompt Button</td>
                        <td>Editable SVG</td>
                        <td>HTML <code>.md</code></td>
                        <td>
                          <Link href="/playground/pixel-prompt-button" style={{ color: "#facc15" }}>
                            Open &rarr;
                          </Link>
                        </td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600 }}>Heat Distortion</td>
                        <td>High-res PNG</td>
                        <td>HTML <code>.md</code></td>
                        <td>
                          <Link href="/playground/heat-distortion" style={{ color: "#facc15" }}>
                            Open &rarr;
                          </Link>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>
            </>
          )}
        </main>

        {/* RIGHT TOC */}
        <aside className="docs-right" aria-label="On this page">
          <div style={{ fontSize: 12, fontWeight: 600, color: "#e4e4e7", marginBottom: 10 }}>
            On this page
          </div>
          <nav className="docs-toc-list">
            {tocItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="docs-toc-link"
                data-active={activeToc === item.id}
                onClick={() => setActiveToc(item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </aside>
      </div>
    </div>
  );
}
