"use client";

import * as React from "react";
import Link from "next/link";
import { DocsLeftSidebar } from "@/components/studio/DocsLeftSidebar";

const TOC_ITEMS = [
  { id: "overview", label: "Overview" },
  { id: "workflow", label: "How It Works" },
  { id: "built-for", label: "Built For" },
  { id: "components", label: "Components" },
  { id: "faq", label: "FAQ" },
];

type AudienceId = "founders" | "designers" | "engineers";

const AUDIENCES: Record<
  AudienceId,
  {
    label: string;
    headline: string;
    points: string[];
    ctaLabel: string;
    ctaHref: string;
  }
> = {
  founders: {
    label: "Founders",
    headline: "Ship high-craft landing pages and MVPs without hiring a shader specialist.",
    points: [
      "MIT-licensed — free for commercial products with zero lock-in",
      "Customize colors, typography, and physics live in the browser",
      "Go from playground to production in under two minutes",
    ],
    ctaLabel: "Try Silk Designs Card",
    ctaHref: "/playground/silk-designs-card",
  },
  designers: {
    label: "Designers",
    headline: "Move directly between live WebGL/SVG previews, Figma canvas, and Figma Make.",
    points: [
      "Copy SVG for Figma to paste editable vector frames and text layers",
      "Copy high-res PNG snapshots (including transparent Paper Burn cutouts)",
      "Export compact HTML .md specs tailored for Figma Make prompts",
    ],
    ctaLabel: "Read Figma Make Docs",
    ctaHref: "/docs/figma-make",
  },
  engineers: {
    label: "Engineers",
    headline: "Drop clean, zero-dependency TypeScript files straight into your React codebase.",
    points: [
      "Single-file .tsx components — no extra animation or UI packages",
      "React 18 & 19, Next.js App Router, and strict TypeScript ready",
      "Built-in prefers-reduced-motion support and CSS fallbacks",
    ],
    ctaLabel: "Read React Docs",
    ctaHref: "/docs/react",
  },
};

const COMPONENTS_LIST = [
  {
    name: "Silk Designs Card",
    engine: "WebGL1 fBm + SVG",
    exportType: "TSX · SVG · HTML .md",
    href: "/playground/silk-designs-card",
    isNew: true,
  },
  {
    name: "Growth Poster",
    engine: "2D Canvas + Type",
    exportType: "TSX · PNG · HTML .md",
    href: "/playground/growth-poster",
    isNew: true,
  },
  {
    name: "Paper Burn",
    engine: "WebGL1 + Ash Particles",
    exportType: "TSX · Transparent PNG · HTML .md",
    href: "/playground/paper-burn",
  },
  {
    name: "Pixel Prompt Button",
    engine: "Animated SVG Mosaic",
    exportType: "TSX · Editable SVG · HTML .md",
    href: "/playground/pixel-prompt-button",
  },
  {
    name: "Heat Distortion",
    engine: "WebGL1 Refraction",
    exportType: "TSX · PNG · HTML .md",
    href: "/playground/heat-distortion",
  },
];

const FAQS = [
  {
    q: "What is Zombie UI?",
    a: "An open-source (MIT) collection of interactive React, WebGL1 shader, 2D Canvas, and SVG components built for founders, designers, and engineers.",
  },
  {
    q: "Do I need to install an npm package?",
    a: "No. Every component is self-contained with zero external animation or UI dependencies—copy or download the TSX file directly into your project.",
  },
  {
    q: "How does it work with Figma and Figma Make?",
    a: "Each playground includes 1-click Copy SVG / Copy PNG for Figma canvas, plus Copy for Figma Make which exports a standalone HTML .md file.",
  },
  {
    q: "Who maintains Zombie UI?",
    a: "Zombie UI is an open-source project maintained on GitHub (oneiroi-s/zombie-ui) under the permissive MIT license.",
  },
];

export function IntroductionClient() {
  const [activeToc, setActiveToc] = React.useState("overview");
  const [audience, setAudience] = React.useState<AudienceId>("founders");
  const [openFaq, setOpenFaq] = React.useState<number | null>(0);

  const currentAudience = AUDIENCES[audience];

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
          padding: 36px 44px 96px;
          display: flex;
          flex-direction: column;
          gap: 44px;
          max-width: 820px;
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

        .intro-kicker {
          font-size: 11.5px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #facc15;
        }

        .intro-h1 {
          margin: 0;
          font-size: 34px;
          line-height: 1.16;
          font-weight: 600;
          letter-spacing: -0.03em;
          color: #fafafa;
        }

        .intro-lead {
          margin: 0;
          font-size: 15.5px;
          line-height: 1.65;
          color: #a1a1aa;
          max-width: 600px;
        }

        .intro-h2 {
          margin: 0;
          font-size: 19px;
          font-weight: 600;
          letter-spacing: -0.02em;
          color: #f4f4f5;
        }

        .intro-actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 10px;
          margin-top: 4px;
        }

        .intro-btn-primary {
          display: inline-flex;
          align-items: center;
          height: 36px;
          padding: 0 15px;
          border-radius: 8px;
          background-color: #facc15;
          color: #09090b;
          font-size: 13px;
          font-weight: 600;
          text-decoration: none;
        }

        .intro-btn-primary:hover {
          background-color: #fde047;
          transform: translateY(-1px);
        }

        .intro-btn-secondary {
          display: inline-flex;
          align-items: center;
          height: 36px;
          padding: 0 14px;
          border-radius: 8px;
          border: 1px solid #272730;
          background-color: #121216;
          color: #e4e4e7;
          font-size: 13px;
          font-weight: 500;
          text-decoration: none;
        }

        .intro-btn-secondary:hover {
          border-color: #3a3a46;
          background-color: #18181e;
          transform: translateY(-1px);
        }

        .intro-split-2 {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px;
        }

        @media (max-width: 680px) {
          .intro-split-2 {
            grid-template-columns: 1fr;
          }
        }

        .intro-panel {
          padding: 18px;
          border-radius: 12px;
          border: 1px solid #222229;
          background-color: #0f0f13;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .intro-panel:hover {
          border-color: #32323d;
        }

        .intro-code-line {
          font-family: var(--font-mono);
          font-size: 12px;
          padding: 9px 11px;
          border-radius: 8px;
          background-color: #09090c;
          border: 1px solid #1e1e25;
          color: #e4e4e7;
          overflow-x: auto;
          white-space: nowrap;
        }

        .intro-tabs {
          display: inline-flex;
          gap: 4px;
          padding: 4px;
          border-radius: 10px;
          border: 1px solid #222229;
          background-color: #0f0f13;
          align-self: flex-start;
        }

        .intro-tab {
          height: 32px;
          padding: 0 13px;
          border-radius: 7px;
          border: 1px solid transparent;
          background: transparent;
          color: #a1a1aa;
          font-size: 12.5px;
          font-weight: 500;
          cursor: pointer;
        }

        .intro-tab:hover {
          color: #f4f4f5;
        }

        .intro-tab[data-active="true"] {
          background-color: rgba(250, 204, 21, 0.14);
          border-color: rgba(250, 204, 21, 0.34);
          color: #facc15;
          font-weight: 600;
        }

        .intro-list {
          margin: 0;
          padding: 0;
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .intro-list li {
          display: flex;
          align-items: flex-start;
          gap: 9px;
          font-size: 13.5px;
          line-height: 1.5;
          color: #d4d4d8;
        }

        .intro-comp-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 12px 14px;
          border-bottom: 1px solid #1c1c22;
          text-decoration: none;
          color: inherit;
        }

        .intro-comp-row:last-child {
          border-bottom: none;
        }

        .intro-comp-row:hover {
          background-color: #141419;
        }

        .intro-faq-item {
          border-bottom: 1px solid #1e1e25;
        }

        .intro-faq-item:last-child {
          border-bottom: none;
        }

        .intro-faq-btn {
          width: 100%;
          padding: 14px 16px;
          border: none;
          background: transparent;
          color: #f4f4f5;
          font-size: 13.5px;
          font-weight: 500;
          text-align: left;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          cursor: pointer;
        }

        .intro-faq-btn:hover {
          background-color: #131318;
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
            padding: 24px 16px 64px;
          }
        }
      `}</style>

      <div className="docs-grid">
        <DocsLeftSidebar activeHref="/introduction" />

        <main className="docs-center">
          {/* 1. OVERVIEW */}
          <section
            id="overview"
            style={{ display: "flex", flexDirection: "column", gap: 14 }}
          >
            <div className="intro-kicker">Introduction</div>
            <h1 className="intro-h1">
              Interactive shaders &amp; SVG UI, ready to copy.
            </h1>
            <p className="intro-lead">
              Zombie UI is an open-source collection of zero-dependency React
              components and standalone HTML specs built for founders,
              designers, and engineers.
            </p>
            <div className="intro-actions">
              <Link href="/docs/react" className="intro-btn-primary">
                React Docs
              </Link>
              <Link href="/docs/figma-make" className="intro-btn-secondary">
                Figma Make Docs
              </Link>
              <a
                href="https://github.com/oneiroi-s/zombie-ui"
                target="_blank"
                rel="noopener noreferrer"
                className="intro-btn-secondary"
              >
                GitHub &#8599;
              </a>
            </div>
          </section>

          {/* 2. HOW IT WORKS */}
          <section
            id="workflow"
            style={{ display: "flex", flexDirection: "column", gap: 14 }}
          >
            <h2 className="intro-h2">One playground, two export paths</h2>
            <div className="intro-split-2">
              <div className="intro-panel">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 13.5, fontWeight: 600, color: "#f4f4f5" }}>
                    For Code (React &amp; Next.js)
                  </span>
                  <span style={{ fontSize: 11.5, color: "#facc15", fontWeight: 600 }}>
                    .tsx
                  </span>
                </div>
                <p style={{ margin: 0, fontSize: 13, lineHeight: 1.6, color: "#a1a1aa" }}>
                  Tune props in any playground, then copy a single self-contained
                  file with zero npm dependencies.
                </p>
                <div className="intro-code-line">
                  import &#123; SilkDesignsCard &#125; from &quot;@/components/ui/silk-designs-card&quot;
                </div>
              </div>

              <div className="intro-panel">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 13.5, fontWeight: 600, color: "#f4f4f5" }}>
                    For Design (Figma &amp; Figma Make)
                  </span>
                  <span style={{ fontSize: 11.5, color: "#facc15", fontWeight: 600 }}>
                    .svg / .md
                  </span>
                </div>
                <p style={{ margin: 0, fontSize: 13, lineHeight: 1.6, color: "#a1a1aa" }}>
                  Paste editable SVG vectors into Figma, or export a compact
                  HTML <code style={{ color: "#e4e4e7" }}>.md</code> spec for
                  Figma Make.
                </p>
                <div className="intro-code-line">
                  Copy for Figma Make &rarr; Paste into prompt
                </div>
              </div>
            </div>
          </section>

          {/* 3. INTERACTIVE AUDIENCE SWITCHER */}
          <section
            id="built-for"
            style={{ display: "flex", flexDirection: "column", gap: 14 }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
              <h2 className="intro-h2">Built for your workflow</h2>
              <div className="intro-tabs" role="tablist" aria-label="Target audience">
                {(["founders", "designers", "engineers"] as AudienceId[]).map((id) => (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={audience === id}
                    data-active={audience === id}
                    className="intro-tab"
                    onClick={() => setAudience(id)}
                  >
                    {AUDIENCES[id].label}
                  </button>
                ))}
              </div>
            </div>

            <div className="intro-panel" style={{ gap: 14 }}>
              <div style={{ fontSize: 15, fontWeight: 500, color: "#f4f4f5", lineHeight: 1.5 }}>
                {currentAudience.headline}
              </div>
              <ul className="intro-list">
                {currentAudience.points.map((point) => (
                  <li key={point}>
                    <span style={{ color: "#facc15", fontWeight: 700 }}>&bull;</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div>
                <Link
                  href={currentAudience.ctaHref}
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: "#facc15",
                    textDecoration: "none",
                  }}
                >
                  {currentAudience.ctaLabel} &rarr;
                </Link>
              </div>
            </div>
          </section>

          {/* 4. COMPONENTS AT A GLANCE */}
          <section
            id="components"
            style={{ display: "flex", flexDirection: "column", gap: 12 }}
          >
            <h2 className="intro-h2">Components</h2>
            <div
              style={{
                borderRadius: 12,
                border: "1px solid #222229",
                backgroundColor: "#0f0f13",
                overflow: "hidden",
              }}
            >
              {COMPONENTS_LIST.map((item) => (
                <Link key={item.href} href={item.href} className="intro-comp-row">
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: 13.5, fontWeight: 600, color: "#f4f4f5" }}>
                      {item.name}
                    </span>
                    {item.isNew && <span className="docs-new-badge">New</span>}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <span style={{ fontSize: 12, color: "#71717a" }}>
                      {item.engine}
                    </span>
                    <span style={{ fontSize: 12, color: "#a1a1aa", fontFamily: "var(--font-mono)" }}>
                      {item.exportType}
                    </span>
                    <span style={{ fontSize: 13, color: "#facc15" }}>&rarr;</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* 5. ACCORDION FAQ + ABOUT */}
          <section
            id="faq"
            style={{ display: "flex", flexDirection: "column", gap: 12 }}
          >
            <h2 className="intro-h2">FAQ &amp; License</h2>
            <div
              style={{
                borderRadius: 12,
                border: "1px solid #222229",
                backgroundColor: "#0f0f13",
                overflow: "hidden",
              }}
            >
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="intro-faq-item">
                    <button
                      type="button"
                      className="intro-faq-btn"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                    >
                      <span>{item.q}</span>
                      <span
                        style={{
                          color: isOpen ? "#facc15" : "#71717a",
                          fontSize: 15,
                          lineHeight: 1,
                        }}
                      >
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    {isOpen && (
                      <div
                        style={{
                          padding: "0 16px 14px",
                          fontSize: 13,
                          lineHeight: 1.65,
                          color: "#a1a1aa",
                        }}
                      >
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          <footer
            style={{
              paddingTop: 24,
              borderTop: "1px solid #1e1e24",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
              fontSize: 12.5,
              color: "#71717a",
            }}
          >
            <span>Zombie UI — MIT Open Source</span>
            <nav aria-label="Related links" style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
              <Link href="/" style={{ color: "#a1a1aa", textDecoration: "none" }}>
                Home
              </Link>
              <Link href="/docs/react" style={{ color: "#a1a1aa", textDecoration: "none" }}>
                React Docs
              </Link>
              <Link href="/docs/figma-make" style={{ color: "#a1a1aa", textDecoration: "none" }}>
                Figma Make Docs
              </Link>
              <a href="/sitemap.xml" style={{ color: "#a1a1aa", textDecoration: "none" }}>
                Sitemap
              </a>
              <a href="/llms.txt" style={{ color: "#a1a1aa", textDecoration: "none" }}>
                llms.txt
              </a>
              <a
                href="https://github.com/oneiroi-s/zombie-ui"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#a1a1aa", textDecoration: "none" }}
              >
                GitHub
              </a>
            </nav>
          </footer>
        </main>

        <aside className="docs-right" aria-label="On this page">
          <div style={{ fontSize: 12, fontWeight: 600, color: "#e4e4e7", marginBottom: 10 }}>
            On this page
          </div>
          <nav className="docs-toc-list">
            {TOC_ITEMS.map((item) => (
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
