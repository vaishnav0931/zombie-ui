"use client";

import * as React from "react";
import Link from "next/link";
import { DocsLeftSidebar } from "@/components/studio/DocsLeftSidebar";

const TOC_ITEMS = [
  { id: "what-is-zombie-ui", label: "What is Zombie UI?" },
  { id: "why-zero-dependency", label: "Why Zero Dependencies" },
  { id: "who-it-is-for", label: "Who It Is For" },
  { id: "about-us", label: "About Us" },
  { id: "faq", label: "FAQ" },
];

const FAQS = [
  {
    q: "What is Zombie UI?",
    a: "Zombie UI is an open-source (MIT) library of interactive React, WebGL1 fragment shader, 2D Canvas, and SVG components built for startup founders, product designers, and engineers using Figma to React and HTML to Figma Make workflows.",
  },
  {
    q: "Why do startup founders and product teams choose Zombie UI?",
    a: "Founders can ship memorable, high-craft landing pages and MVPs in minutes instead of spending weeks building custom WebGL shaders or micro-interactions from scratch—with zero vendor lock-in under the MIT license.",
  },
  {
    q: "Do I need to install an npm package to use Zombie UI?",
    a: "No. Every component is a single self-contained TSX file with zero external animation or UI dependencies. You copy or download the code directly into your project and own 100% of it.",
  },
  {
    q: "How does Zombie UI work with Figma Make?",
    a: "Each component playground includes a 1-click Copy for Figma Make action that exports a compact Markdown (.md) specification containing a standalone index.html implementation ready to paste into Figma Make.",
  },
  {
    q: "Can I paste Zombie UI components into Figma as editable vectors?",
    a: "Yes. Vector-based components such as Silk Designs Card and Pixel Prompt Button copy layered SVG frames with editable text and paths so you can press Ctrl+V or Cmd+V directly onto your Figma canvas.",
  },
];

export function IntroductionClient() {
  const [activeToc, setActiveToc] = React.useState("what-is-zombie-ui");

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
            padding: 22px 16px 64px;
          }
        }
      `}</style>

      <div className="docs-grid">
        <DocsLeftSidebar activeHref="/introduction" />

        <main className="docs-center">
          <section
            id="what-is-zombie-ui"
            style={{ display: "flex", flexDirection: "column", gap: 14 }}
          >
            <div style={{ fontSize: 12, fontWeight: 600, color: "#facc15" }}>
              INTRODUCTION &amp; ABOUT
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
              What is Zombie UI?
            </h1>
            <p className="docs-p">
              <strong style={{ color: "#f4f4f5" }}>Zombie UI</strong> is an
              open-source collection of interactive React components, WebGL1
              fragment shaders, 2D Canvas generators, and vector SVG micro-interactions
              crafted for <strong style={{ color: "#f4f4f5" }}>Figma to React</strong>{" "}
              and <strong style={{ color: "#f4f4f5" }}>HTML to Figma Make</strong>{" "}
              workflows.
            </p>
            <div className="docs-callout">
              <strong style={{ color: "#fde047" }}>
                Built for both code &amp; canvas:
              </strong>{" "}
              Customize any component in an interactive studio playground, then
              export clean TSX for Next.js/React or a standalone HTML{" "}
              <code>.md</code> specification for Figma Make.
            </div>
          </section>

          <section
            id="why-zero-dependency"
            style={{ display: "flex", flexDirection: "column", gap: 14 }}
          >
            <h2 className="docs-h2">Why Zero-Dependency Components?</h2>
            <p className="docs-p">
              Modern UI libraries often ship megabytes of runtime wrappers,
              opinionated CSS frameworks, and breaking version locks. Zombie UI
              takes the opposite approach: every shader, canvas poster, and
              interactive button lives in a single readable file with zero
              external animation or UI packages.
            </p>
            <div className="docs-grid-2">
              <div className="docs-mini-card">
                <div style={{ fontSize: 14, fontWeight: 600, color: "#f4f4f5" }}>
                  For React &amp; Next.js Engineers
                </div>
                <p className="docs-p" style={{ fontSize: 13 }}>
                  Drop a self-contained <code>.tsx</code> file straight into{" "}
                  <code>components/ui/</code>. Full TypeScript support, React 18
                  &amp; 19 compatibility, and{" "}
                  <code>prefers-reduced-motion</code> built in.
                </p>
              </div>
              <div className="docs-mini-card">
                <div style={{ fontSize: 14, fontWeight: 600, color: "#f4f4f5" }}>
                  For Figma &amp; Figma Make Designers
                </div>
                <p className="docs-p" style={{ fontSize: 13 }}>
                  Copy editable SVG vector layers or transparent PNGs into Figma
                  canvas, or copy compact HTML <code>.md</code> prompts tailored
                  for Figma Make.
                </p>
              </div>
            </div>
          </section>

          <section
            id="who-it-is-for"
            style={{ display: "flex", flexDirection: "column", gap: 14 }}
          >
            <h2 className="docs-h2">Built for Founders, Designers &amp; Engineers</h2>
            <div className="docs-grid-2">
              <div className="docs-mini-card">
                <div style={{ fontSize: 14, fontWeight: 600, color: "#f4f4f5" }}>
                  Startup Founders
                </div>
                <p className="docs-p" style={{ fontSize: 13 }}>
                  Launch standout landing pages, SaaS demos, and MVPs faster
                  with signature WebGL and SVG interactions—MIT-licensed with
                  zero package lock-in.
                </p>
              </div>
              <div className="docs-mini-card">
                <div style={{ fontSize: 14, fontWeight: 600, color: "#f4f4f5" }}>
                  Product Designers
                </div>
                <p className="docs-p" style={{ fontSize: 13 }}>
                  Tune shaders, typography, and motion live in the browser, then
                  paste editable SVG frames into Figma or compact HTML{" "}
                  <code>.md</code> prompts straight into Figma Make.
                </p>
              </div>
              <div className="docs-mini-card">
                <div style={{ fontSize: 14, fontWeight: 600, color: "#f4f4f5" }}>
                  Design &amp; Frontend Engineers
                </div>
                <p className="docs-p" style={{ fontSize: 13 }}>
                  Copy self-contained TypeScript React components straight into
                  Next.js, Vite, or any React app without fighting heavy third-party
                  runtime dependencies.
                </p>
              </div>
            </div>
          </section>

          <section
            id="about-us"
            style={{ display: "flex", flexDirection: "column", gap: 14 }}
          >
            <h2 className="docs-h2">About Us</h2>
            <p className="docs-p">
              Zombie UI is an independent, MIT-licensed open-source project
              maintained on{" "}
              <a
                href="https://github.com/oneiroi-s/zombie-ui"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#facc15", textDecoration: "underline" }}
              >
                GitHub
              </a>
              . Our mission is to make expressive WebGL shaders, tactile
              micro-interactions, and Figma-ready UI primitives accessible to
              every developer and designer—free to copy, modify, and ship in
              personal or commercial products.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <Link
                href="/docs/react"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  height: 36,
                  padding: "0 14px",
                  borderRadius: 8,
                  backgroundColor: "#facc15",
                  color: "#09090b",
                  fontSize: 13,
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                Read React Docs &rarr;
              </Link>
              <Link
                href="/docs/figma-make"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  height: 36,
                  padding: "0 14px",
                  borderRadius: 8,
                  border: "1px solid #272730",
                  backgroundColor: "#141418",
                  color: "#f4f4f5",
                  fontSize: 13,
                  fontWeight: 500,
                  textDecoration: "none",
                }}
              >
                Read Figma Make Docs &rarr;
              </Link>
            </div>
          </section>

          <section
            id="faq"
            style={{ display: "flex", flexDirection: "column", gap: 14 }}
          >
            <h2 className="docs-h2">Frequently Asked Questions</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {FAQS.map((item) => (
                <div key={item.q} className="docs-mini-card">
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#f4f4f5" }}>
                    {item.q}
                  </div>
                  <p className="docs-p" style={{ fontSize: 13 }}>
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </section>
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
