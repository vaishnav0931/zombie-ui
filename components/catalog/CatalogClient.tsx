"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PixelPromptButton } from "@/components/ui/pixel-prompt-button";
import { HeatDistortion } from "@/components/ui/heat-distortion";
import {
  DEFAULT_GROWTH_POSTER_CONFIG,
  GrowthPoster,
  buildGrowthPosterUsageSnippet,
} from "@/components/ui/growth-poster";
import {
  DEFAULT_PAPER_BURN_CONFIG,
  PaperBurn,
  buildPaperBurnUsageSnippet,
} from "@/components/ui/paper-burn";
import {
  DEFAULT_SILK_DESIGNS_CONFIG,
  SilkDesignsCard,
  buildSilkDesignsUsageSnippet,
} from "@/components/ui/silk-designs-card";
import { copyTextToClipboard } from "@/lib/figma-export";
import {
  trackComponentButton,
  type AnalyticsComponentId,
} from "@/lib/analytics";

const GITHUB_REPO_URL = "https://github.com/vaishnav0931/screenshot-plugin-figma";

const HEAT_SNIPPET = `<HeatDistortion
  text="SHIMMER"
  strength={0.045}
  speed={1.2}
  chromaticAberration={0.012}
/>`;

const PIXEL_SNIPPET = `<PixelPromptButton
  label="Generate prompt"
  size="md"
/>`;

const PAPER_BURN_SNIPPET = buildPaperBurnUsageSnippet(
  DEFAULT_PAPER_BURN_CONFIG
);

export function CatalogClient() {
  const router = useRouter();
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [statusMsg, setStatusMsg] = React.useState<string | null>(null);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [categoryFilter, setCategoryFilter] = React.useState<
    "all" | "shader" | "button"
  >("all");

  const toastTimer = React.useRef<number | null>(null);

  const flashStatus = React.useCallback((msg: string, id?: string) => {
    setStatusMsg(msg);
    if (id) setCopiedId(id);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => {
      setStatusMsg(null);
      setCopiedId(null);
    }, 2200);
  }, []);

  React.useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const handleOpenPlayground = React.useCallback(
    (href: string, componentId: AnalyticsComponentId) => {
      trackComponentButton(componentId, "open_playground", {
        source: "landing",
      });
      router.push(href);
    },
    [router]
  );

  const handleCopySnippet = async (
    snippet: string,
    id: string,
    label: string,
    componentId: AnalyticsComponentId
  ) => {
    trackComponentButton(componentId, "copy_jsx", {
      source: "landing",
      label,
    });
    const ok = await copyTextToClipboard(snippet);
    flashStatus(ok ? `Copied ${label} JSX` : "Clipboard unavailable", id);
  };

  const matchesFilter = (
    title: string,
    description: string,
    category: "shader" | "button"
  ) => {
    if (categoryFilter !== "all" && categoryFilter !== category) return false;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      title.toLowerCase().includes(q) || description.toLowerCase().includes(q)
    );
  };

  const showSilkCard = matchesFilter(
    "Silk Designs Card",
    "300x300 square Designs card with a domain-warped fbm 3D silk WebGL fragment shader, curved SVG cream tab, and 3D pointer tilt.",
    "shader"
  );
  const showGrowthPoster = matchesFilter(
    "Growth Poster",
    "Editorial gradient-band poster with Playfair Display + Inter typography, film grain, theme presets, and high-res PNG export.",
    "shader"
  );
  const showPaperBurn = matchesFilter(
    "Paper Burn",
    "Press-and-hold button that burns away with WebGL embers, random drifting ashes, and a built-in Restore action.",
    "button"
  );
  const showPixelPrompt = matchesFilter(
    "Pixel Prompt Button",
    "Animated SVG pixel mosaic pill with cursor-reactive gradients and Figma vector export.",
    "button"
  );
  const showHeatDistortion = matchesFilter(
    "Heat Distortion",
    "Real-time WebGL shimmer shader for typography or uploaded images with PNG export for Figma.",
    "shader"
  );

  const visibleCount = [
    showSilkCard,
    showGrowthPoster,
    showPaperBurn,
    showPixelPrompt,
    showHeatDistortion,
  ].filter(Boolean).length;

  return (
    <div className="zui-home">
      <style>{`
        .zui-home {
          min-height: 100vh;
          background-color: #09090d;
          color: #f4f4f6;
          display: flex;
          flex-direction: column;
          font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        }

        /* Minimal Top Bar */
        .zui-nav {
          width: 100%;
          max-width: 1180px;
          margin: 0 auto;
          padding: 18px 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }

        .zui-brand {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          text-decoration: none;
          color: #f4f4f6;
          font-size: 14px;
          font-weight: 600;
          letter-spacing: -0.01em;
        }

        .zui-brand-mark {
          width: 28px;
          height: 28px;
          border-radius: 7px;
          object-fit: cover;
          display: block;
          background-color: #000000;
          border: 1px solid #262634;
        }

        .zui-nav-right {
          display: flex;
          align-items: center;
          gap: 24px;
        }

        .zui-nav-links {
          display: flex;
          align-items: center;
          gap: 22px;
        }

        .zui-nav-link {
          font-size: 13px;
          font-weight: 500;
          color: #a1a1b0;
          text-decoration: none;
          transition: color 140ms ease;
        }

        .zui-nav-link:hover {
          color: #ffffff;
        }

        .zui-nav-cta {
          height: 34px;
          padding: 0 15px;
          border-radius: 8px;
          background-color: #12121a;
          border: 1px solid #262634;
          color: #f4f4f6;
          font-size: 13px;
          font-weight: 600;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: border-color 140ms ease, background-color 140ms ease;
        }

        .zui-nav-cta:hover {
          border-color: #8f84ff;
          background-color: #181824;
        }

        @media (max-width: 640px) {
          .zui-nav-links {
            display: none;
          }
        }

        /* Centered Hero */
        .zui-hero-center {
          width: 100%;
          max-width: 820px;
          margin: 0 auto;
          padding: 84px 24px 68px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 24px;
        }

        .zui-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 15px;
          border-radius: 9999px;
          background-color: #101017;
          border: 1px solid #232330;
          font-size: 12px;
          font-weight: 500;
          color: #b0b0bf;
        }

        .zui-hero-h1 {
          margin: 0;
          font-size: clamp(38px, 6.2vw, 64px);
          font-weight: 700;
          line-height: 1.06;
          letter-spacing: -0.035em;
        }

        .zui-hero-h1-top {
          display: block;
          color: #f8f8fc;
        }

        .zui-hero-h1-accent {
          display: block;
          color: #8f84ff;
        }

        .zui-hero-sub {
          margin: 0;
          max-width: 520px;
          font-size: 16px;
          line-height: 1.6;
          color: #9696a6;
        }

        .zui-hero-actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin-top: 6px;
        }

        .zui-btn-lavender {
          height: 42px;
          padding: 0 22px;
          border-radius: 9px;
          background-color: #9b8cff;
          border: 1px solid #9b8cff;
          color: #0b0b11;
          font-size: 13.5px;
          font-weight: 600;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background-color 140ms ease, transform 140ms ease;
        }

        .zui-btn-lavender:hover {
          background-color: #aba0ff;
          transform: translateY(-1px);
        }

        .zui-btn-dark {
          height: 42px;
          padding: 0 22px;
          border-radius: 9px;
          background-color: #12121a;
          border: 1px solid #272735;
          color: #f4f4f6;
          font-size: 13.5px;
          font-weight: 600;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: border-color 140ms ease, background-color 140ms ease;
        }

        .zui-btn-dark:hover {
          border-color: #46465f;
          background-color: #181823;
        }

        /* Main Sections Container */
        .zui-main {
          width: 100%;
          max-width: 1180px;
          margin: 0 auto;
          padding: 20px 24px 88px;
          display: flex;
          flex-direction: column;
          gap: 72px;
        }

        /* Catalog Header */
        .zui-section-header {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-end;
          justify-content: space-between;
          gap: 16px;
          padding-bottom: 18px;
          border-bottom: 1px solid #1d1d27;
        }

        .zui-section-title {
          margin: 0;
          font-size: 22px;
          font-weight: 600;
          letter-spacing: -0.02em;
          color: #f4f4f6;
        }

        .zui-section-subtitle {
          margin: 6px 0 0;
          font-size: 13.5px;
          color: #9696a6;
        }

        .zui-filter-controls {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 10px;
        }

        .zui-tabs {
          display: inline-flex;
          padding: 3px;
          border-radius: 8px;
          background-color: #111118;
          border: 1px solid #232330;
          gap: 2px;
        }

        .zui-tab-btn {
          height: 28px;
          padding: 0 11px;
          border-radius: 6px;
          border: none;
          background: transparent;
          color: #9696a6;
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
        }

        .zui-tab-btn[data-active="true"] {
          background-color: #222230;
          color: #ffffff;
        }

        .zui-search-input {
          height: 34px;
          width: 210px;
          padding: 0 12px;
          border-radius: 8px;
          background-color: #111118;
          border: 1px solid #232330;
          color: #f4f4f6;
          font-size: 12.5px;
          outline: none;
        }

        .zui-search-input:focus {
          border-color: #8f84ff;
        }

        /* Component Cards */
        .catalog-card:hover {
          border-color: #8f84ff;
        }

        .zui-card-clickable {
          cursor: pointer;
        }

        .zui-stage-preview {
          background-color: #0b0b10;
          background-image: radial-gradient(rgba(255, 255, 255, 0.07) 1px, transparent 1px);
          background-size: 20px 20px;
          min-height: 320px;
          padding: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .zui-card-body {
          flex: 1;
          background-color: #111118;
          border-top: 1px solid #21212d;
          padding: 18px 20px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 16px;
        }

        .zui-card-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
        }

        .zui-card-title {
          font-size: 16px;
          font-weight: 600;
          letter-spacing: -0.01em;
          color: #f4f4f6;
          text-decoration: none;
        }

        .zui-card-title:hover {
          color: #a298ff;
        }

        .zui-card-tag {
          font-size: 11px;
          font-weight: 500;
          padding: 2px 8px;
          border-radius: 6px;
          background-color: #181823;
          border: 1px solid #272736;
          color: #b4b4c4;
          white-space: nowrap;
        }

        .zui-card-desc {
          margin: 6px 0 0;
          font-size: 13.5px;
          line-height: 1.55;
          color: #9696a6;
          max-width: 56ch;
        }

        .zui-card-actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 8px;
        }

        /* Features Grid */
        .zui-features-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
        }

        @media (max-width: 820px) {
          .zui-features-grid {
            grid-template-columns: 1fr;
          }
        }

        .zui-feature-card {
          padding: 22px;
          border-radius: 12px;
          background-color: #101017;
          border: 1px solid #21212d;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .zui-feature-title {
          margin: 0;
          font-size: 15px;
          font-weight: 600;
          color: #f4f4f6;
        }

        .zui-feature-desc {
          margin: 0;
          font-size: 13.5px;
          line-height: 1.55;
          color: #9696a6;
        }

        /* Docs Quick Start Card */
        .zui-docs-box {
          padding: 24px;
          border-radius: 14px;
          background-color: #101017;
          border: 1px solid #21212d;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }

        /* Footer */
        .zui-footer {
          border-top: 1px solid #1b1b24;
          padding: 28px 24px;
        }

        .zui-footer-inner {
          max-width: 1180px;
          margin: 0 auto;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          font-size: 13px;
          color: #7c7c8e;
        }

        .zui-footer-links {
          display: flex;
          flex-wrap: wrap;
          gap: 18px;
        }

        .zui-footer-link {
          color: #9696a6;
          text-decoration: none;
        }

        .zui-footer-link:hover {
          color: #f4f4f6;
        }
      `}</style>

      {/* MINIMAL TOP NAVIGATION */}
      <header className="zui-nav">
        <Link href="/" className="zui-brand">
          <img
            src="/logo.jpg"
            alt="Zombie UI logo"
            width={28}
            height={28}
            className="zui-brand-mark"
          />
          <span>Zombie UI</span>
        </Link>

        <div className="zui-nav-right">
          <nav className="zui-nav-links" aria-label="Primary">
            <Link
              href="/playground/silk-designs-card"
              className="zui-nav-link"
              onClick={() =>
                trackComponentButton("silk-designs-card", "nav_components", {
                  source: "header",
                })
              }
            >
              Components
            </Link>
            <a href="#features" className="zui-nav-link">
              Features
            </a>
            <a href="#docs" className="zui-nav-link">
              Docs
            </a>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="zui-nav-link"
              aria-label="Zombie UI on GitHub"
              onClick={() =>
                trackComponentButton("landing", "github_link", {
                  source: "header",
                })
              }
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
              <span>GitHub</span>
            </a>
          </nav>

          {statusMsg && (
            <span
              role="status"
              style={{
                fontSize: 12,
                color: "#c4bdff",
                backgroundColor: "rgba(155, 140, 255, 0.14)",
                border: "1px solid rgba(155, 140, 255, 0.35)",
                borderRadius: 6,
                padding: "4px 10px",
              }}
            >
              {statusMsg}
            </span>
          )}

          <Link
            href="/playground/silk-designs-card"
            className="zui-nav-cta"
            onClick={() =>
              trackComponentButton("silk-designs-card", "nav_get_started", {
                source: "header",
              })
            }
          >
            Get started
          </Link>
        </div>
      </header>

      {/* CENTERED HERO */}
      <section className="zui-hero-center" aria-label="Zombie UI introduction">
        <div className="zui-pill">
          5 components &middot; React &middot; WebGL &middot; Figma
        </div>

        <h1 className="zui-hero-h1">
          <span className="zui-hero-h1-top">Beautiful components.</span>
          <span className="zui-hero-h1-accent">Copy, paste, ship.</span>
        </h1>

        <p className="zui-hero-sub">
          Animated, interactive UI components built with React, WebGL, and SVG.
          No package to install, no lock-in. You own the code.
        </p>

        <div className="zui-hero-actions">
          <a href="#components" className="zui-btn-lavender">
            Browse components
          </a>
          <Link
            href="/playground/silk-designs-card"
            className="zui-btn-dark"
            onClick={() =>
              trackComponentButton("silk-designs-card", "hero_get_started", {
                source: "hero",
              })
            }
          >
            Get started
          </Link>
        </div>
      </section>

      <main className="zui-main">
        {/* COMPONENTS CATALOG */}
        <section id="components" aria-label="Interactive components">
          <div className="zui-section-header">
            <div>
              <h2 className="zui-section-title">Components</h2>
              <p className="zui-section-subtitle">
                Every preview below is live. Interact directly or open its
                studio playground.
              </p>
            </div>

            <div className="zui-filter-controls">
              <div className="zui-tabs" role="tablist" aria-label="Filter by type">
                {(
                  [
                    { id: "all", label: "All (5)" },
                    { id: "shader", label: "Shaders & Canvas" },
                    { id: "button", label: "Interactive Buttons" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={categoryFilter === tab.id}
                    className="zui-tab-btn"
                    data-active={categoryFilter === tab.id}
                    onClick={() => setCategoryFilter(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <input
                type="search"
                className="zui-search-input"
                placeholder="Filter components..."
                aria-label="Filter components"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {visibleCount === 0 ? (
            <div
              style={{
                marginTop: 24,
                padding: "40px 24px",
                borderRadius: 12,
                backgroundColor: "#101017",
                border: "1px solid #21212d",
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 12,
              }}
            >
              <p style={{ margin: 0, fontSize: 14.5, color: "#d4d4dc" }}>
                No components match &ldquo;{searchQuery}&rdquo; in this
                category.
              </p>
              <button
                type="button"
                className="zui-btn-dark"
                style={{ height: 34, padding: "0 14px", fontSize: 12.5 }}
                onClick={() => {
                  setSearchQuery("");
                  setCategoryFilter("all");
                }}
              >
                Show all components
              </button>
            </div>
          ) : (
            <div className="catalog-grid" style={{ marginTop: 24 }}>
              {/* 1. SILK DESIGNS CARD */}
              {showSilkCard && (
                <article
                  className="catalog-card zui-card-clickable"
                  onClick={() =>
                    handleOpenPlayground(
                      "/playground/silk-designs-card",
                      "silk-designs-card"
                    )
                  }
                >
                  <div className="zui-stage-preview">
                    <SilkDesignsCard showControls={false} cardOnly />
                  </div>

                  <div className="zui-card-body">
                    <div>
                      <div className="zui-card-top">
                        <Link
                          href="/playground/silk-designs-card"
                          className="zui-card-title"
                        >
                          Silk Designs Card
                        </Link>
                        <span className="zui-card-tag">
                          WebGL Fragment + SVG
                        </span>
                      </div>
                      <p className="zui-card-desc">
                        300×300 square card with domain-warped fBm 3D silk folds,
                        pointer-tracked specular &amp; rim lighting, curved SVG
                        cream tab, and 3D perspective tilt.
                      </p>
                    </div>

                    <div className="zui-card-actions">
                      <Link
                        href="/playground/silk-designs-card"
                        className="zui-btn-lavender"
                        style={{ height: 33, padding: "0 14px", fontSize: 12.5 }}
                        onClick={() =>
                          trackComponentButton(
                            "silk-designs-card",
                            "open_playground",
                            { source: "landing" }
                          )
                        }
                      >
                        Open playground
                      </Link>
                      <button
                        type="button"
                        className="zui-btn-dark"
                        style={{ height: 33, padding: "0 14px", fontSize: 12.5 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopySnippet(
                            buildSilkDesignsUsageSnippet(
                              DEFAULT_SILK_DESIGNS_CONFIG
                            ),
                            "card-silk",
                            "Silk Designs Card",
                            "silk-designs-card"
                          );
                        }}
                      >
                        {copiedId === "card-silk" ? "Copied JSX!" : "Copy JSX"}
                      </button>
                    </div>
                  </div>
                </article>
              )}

              {/* 2. GROWTH POSTER */}
              {showGrowthPoster && (
                <article
                  className="catalog-card zui-card-clickable"
                  onClick={() =>
                    handleOpenPlayground(
                      "/playground/growth-poster",
                      "growth-poster"
                    )
                  }
                >
                  <div className="zui-stage-preview">
                    <GrowthPoster maxWidth={230} />
                  </div>

                  <div className="zui-card-body">
                    <div>
                      <div className="zui-card-top">
                        <Link
                          href="/playground/growth-poster"
                          className="zui-card-title"
                        >
                          Growth Poster
                        </Link>
                        <span className="zui-card-tag">
                          2D Canvas + Editorial Type
                        </span>
                      </div>
                      <p className="zui-card-desc">
                        Customizable &ldquo;Change is inevitable — Growth is
                        optional.&rdquo; diagonal gradient-band poster with
                        softness, film grain, theme modes, and PNG export.
                      </p>
                    </div>

                    <div className="zui-card-actions">
                      <Link
                        href="/playground/growth-poster"
                        className="zui-btn-lavender"
                        style={{ height: 33, padding: "0 14px", fontSize: 12.5 }}
                        onClick={() =>
                          trackComponentButton(
                            "growth-poster",
                            "open_playground",
                            { source: "landing" }
                          )
                        }
                      >
                        Open playground
                      </Link>
                      <button
                        type="button"
                        className="zui-btn-dark"
                        style={{ height: 33, padding: "0 14px", fontSize: 12.5 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopySnippet(
                            buildGrowthPosterUsageSnippet(
                              DEFAULT_GROWTH_POSTER_CONFIG
                            ),
                            "card-poster",
                            "Growth Poster",
                            "growth-poster"
                          );
                        }}
                      >
                        {copiedId === "card-poster"
                          ? "Copied JSX!"
                          : "Copy JSX"}
                      </button>
                    </div>
                  </div>
                </article>
              )}

              {/* 3. PAPER BURN BUTTON */}
              {showPaperBurn && (
                <article
                  className="catalog-card zui-card-clickable"
                  onClick={() =>
                    handleOpenPlayground(
                      "/playground/paper-burn",
                      "paper-burn"
                    )
                  }
                >
                  <div className="zui-stage-preview">
                    <PaperBurn size="md" />
                  </div>

                  <div className="zui-card-body">
                    <div>
                      <div className="zui-card-top">
                        <Link
                          href="/playground/paper-burn"
                          className="zui-card-title"
                        >
                          Paper Burn Button
                        </Link>
                        <span className="zui-card-tag">
                          WebGL Combustion + Ashes
                        </span>
                      </div>
                      <p className="zui-card-desc">
                        Press-and-hold button that ignites from your pointer
                        with glowing embers, charred carbon edges, random flying
                        ashes, and a built-in Restore action.
                      </p>
                    </div>

                    <div className="zui-card-actions">
                      <Link
                        href="/playground/paper-burn"
                        className="zui-btn-lavender"
                        style={{ height: 33, padding: "0 14px", fontSize: 12.5 }}
                        onClick={() =>
                          trackComponentButton(
                            "paper-burn",
                            "open_playground",
                            { source: "landing" }
                          )
                        }
                      >
                        Open playground
                      </Link>
                      <button
                        type="button"
                        className="zui-btn-dark"
                        style={{ height: 33, padding: "0 14px", fontSize: 12.5 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopySnippet(
                            PAPER_BURN_SNIPPET,
                            "card-burn",
                            "Paper Burn",
                            "paper-burn"
                          );
                        }}
                      >
                        {copiedId === "card-burn" ? "Copied JSX!" : "Copy JSX"}
                      </button>
                    </div>
                  </div>
                </article>
              )}

              {/* 4. PIXEL PROMPT BUTTON */}
              {showPixelPrompt && (
                <article
                  className="catalog-card zui-card-clickable"
                  onClick={() =>
                    handleOpenPlayground(
                      "/playground/pixel-prompt-button",
                      "pixel-prompt-button"
                    )
                  }
                >
                  <div className="zui-stage-preview">
                    <PixelPromptButton size="md" />
                  </div>

                  <div className="zui-card-body">
                    <div>
                      <div className="zui-card-top">
                        <Link
                          href="/playground/pixel-prompt-button"
                          className="zui-card-title"
                        >
                          Pixel Prompt Button
                        </Link>
                        <span className="zui-card-tag">
                          Interactive SVG Mosaic
                        </span>
                      </div>
                      <p className="zui-card-desc">
                        Animated SVG pixel mosaic pill with cursor-reactive
                        color ripples, customizable grid density, and one-click
                        Figma vector SVG copy.
                      </p>
                    </div>

                    <div className="zui-card-actions">
                      <Link
                        href="/playground/pixel-prompt-button"
                        className="zui-btn-lavender"
                        style={{ height: 33, padding: "0 14px", fontSize: 12.5 }}
                        onClick={() =>
                          trackComponentButton(
                            "pixel-prompt-button",
                            "open_playground",
                            { source: "landing" }
                          )
                        }
                      >
                        Open playground
                      </Link>
                      <button
                        type="button"
                        className="zui-btn-dark"
                        style={{ height: 33, padding: "0 14px", fontSize: 12.5 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopySnippet(
                            PIXEL_SNIPPET,
                            "card-pixel",
                            "Pixel Prompt Button",
                            "pixel-prompt-button"
                          );
                        }}
                      >
                        {copiedId === "card-pixel"
                          ? "Copied JSX!"
                          : "Copy JSX"}
                      </button>
                    </div>
                  </div>
                </article>
              )}

              {/* 5. HEAT DISTORTION */}
              {showHeatDistortion && (
                <article
                  className="catalog-card zui-card-clickable"
                  onClick={() =>
                    handleOpenPlayground(
                      "/playground/heat-distortion",
                      "heat-distortion"
                    )
                  }
                >
                  <div className="zui-stage-preview">
                    <div
                      style={{
                        width: 224,
                        height: 224,
                        borderRadius: 10,
                        overflow: "hidden",
                        border: "1px solid #24242b",
                      }}
                    >
                      <HeatDistortion resolution={512} />
                    </div>
                  </div>

                  <div className="zui-card-body">
                    <div>
                      <div className="zui-card-top">
                        <Link
                          href="/playground/heat-distortion"
                          className="zui-card-title"
                        >
                          Heat Distortion Studio
                        </Link>
                        <span className="zui-card-tag">
                          WebGL Refraction Shader
                        </span>
                      </div>
                      <p className="zui-card-desc">
                        Real-time WebGL thermal shimmer and chromatic aberration
                        shader for custom typography or uploaded images with PNG
                        export for Figma.
                      </p>
                    </div>

                    <div className="zui-card-actions">
                      <Link
                        href="/playground/heat-distortion"
                        className="zui-btn-lavender"
                        style={{ height: 33, padding: "0 14px", fontSize: 12.5 }}
                        onClick={() =>
                          trackComponentButton(
                            "heat-distortion",
                            "open_playground",
                            { source: "landing" }
                          )
                        }
                      >
                        Open playground
                      </Link>
                      <button
                        type="button"
                        className="zui-btn-dark"
                        style={{ height: 33, padding: "0 14px", fontSize: 12.5 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopySnippet(
                            HEAT_SNIPPET,
                            "card-heat",
                            "Heat Distortion",
                            "heat-distortion"
                          );
                        }}
                      >
                        {copiedId === "card-heat" ? "Copied JSX!" : "Copy JSX"}
                      </button>
                    </div>
                  </div>
                </article>
              )}
            </div>
          )}
        </section>

        {/* FEATURES SECTION */}
        <section id="features" aria-label="Features">
          <div className="zui-features-grid">
            <div className="zui-feature-card">
              <h3 className="zui-feature-title">Zero package lock-in</h3>
              <p className="zui-feature-desc">
                Every component is a single self-contained TSX file powered by
                native WebGL1, 2D Canvas, or SVG. Copy it once and customize
                every line.
              </p>
            </div>
            <div className="zui-feature-card">
              <h3 className="zui-feature-title">Live studio props</h3>
              <p className="zui-feature-desc">
                Dial in shader relief, grain, ember colors, and motion speed in
                the playground, then copy the generated JSX props directly.
              </p>
            </div>
            <div className="zui-feature-card">
              <h3 className="zui-feature-title">Figma-ready exports</h3>
              <p className="zui-feature-desc">
                Export editable SVG vectors or high-resolution PNG snapshots
                straight to your clipboard and paste them onto your Figma
                canvas.
              </p>
            </div>
          </div>
        </section>

        {/* DOCS / QUICK START SECTION */}
        <section id="docs" aria-label="Quick start documentation">
          <div className="zui-docs-box">
            <div style={{ maxWidth: 620 }}>
              <h2 className="zui-section-title" style={{ fontSize: 19 }}>
                Ready in 30 seconds
              </h2>
              <p className="zui-section-subtitle" style={{ marginTop: 6 }}>
                Open any component playground to inspect its full TSX source,
                live prop controls, and installation snippet.
              </p>
            </div>
            <Link
              href="/playground/silk-designs-card"
              className="zui-btn-lavender"
              style={{ height: 38, padding: "0 18px" }}
            >
              Open component docs
            </Link>
          </div>
        </section>
      </main>

      <footer className="zui-footer">
        <div className="zui-footer-inner">
          <span>Zombie UI — MIT License</span>
          <div className="zui-footer-links">
            <Link
              href="/playground/silk-designs-card"
              className="zui-footer-link"
            >
              Silk Designs Card
            </Link>
            <Link href="/playground/growth-poster" className="zui-footer-link">
              Growth Poster
            </Link>
            <Link href="/playground/paper-burn" className="zui-footer-link">
              Paper Burn
            </Link>
            <Link
              href="/playground/pixel-prompt-button"
              className="zui-footer-link"
            >
              Pixel Prompt Button
            </Link>
            <Link
              href="/playground/heat-distortion"
              className="zui-footer-link"
            >
              Heat Distortion
            </Link>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="zui-footer-link"
              onClick={() =>
                trackComponentButton("landing", "github_link", {
                  source: "landing",
                })
              }
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
