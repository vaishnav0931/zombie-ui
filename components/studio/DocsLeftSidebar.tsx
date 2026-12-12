"use client";

import * as React from "react";
import Link from "next/link";

export const SIDEBAR_COMPONENTS: ReadonlyArray<{
  href: string;
  label: string;
  isNew?: boolean;
}> = [
  { href: "/playground/silk-designs-card", label: "Silk Designs Card", isNew: true },
  { href: "/playground/growth-poster", label: "Growth Poster", isNew: true },
  { href: "/playground/paper-burn", label: "Paper Burn" },
  { href: "/playground/pixel-prompt-button", label: "Pixel Prompt Button" },
  { href: "/playground/heat-distortion", label: "Heat Distortion" },
];

export function DocsLeftSidebar({ activeHref }: { activeHref: string }) {
  const [sidebarQuery, setSidebarQuery] = React.useState("");
  const isDocsRoute = activeHref.startsWith("/docs");
  const [getStartedOpen, setGetStartedOpen] = React.useState<boolean>(true);
  const [componentsOpen, setComponentsOpen] = React.useState<boolean>(true);
  const [docsOpen, setDocsOpen] = React.useState<boolean>(isDocsRoute);

  React.useEffect(() => {
    if (isDocsRoute) {
      setDocsOpen(true);
    }
  }, [isDocsRoute]);

  const filteredComponents = SIDEBAR_COMPONENTS.filter((c) =>
    c.label.toLowerCase().includes(sidebarQuery.trim().toLowerCase())
  );

  const installHref = activeHref === "/introduction" ? "/docs/react#installation" : "#installation";
  const usageHref = activeHref === "/introduction" ? "/docs/react#usage" : "#usage";

  return (
    <aside className="docs-left" aria-label="Site navigation">
      <div style={{ padding: "0 4px" }}>
        <Link
          href="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 9,
            textDecoration: "none",
            color: "#f4f4f5",
            marginBottom: 14,
          }}
        >
          <img
            src="/logo.jpg"
            alt="Zombie UI logo"
            width={26}
            height={26}
            style={{
              width: 26,
              height: 26,
              borderRadius: 6,
              objectFit: "cover",
              display: "block",
              backgroundColor: "#000000",
              border: "1px solid #262634",
            }}
          />
          <span style={{ fontSize: 14, fontWeight: 600, letterSpacing: "-0.01em" }}>
            Zombie UI
          </span>
        </Link>

        <div style={{ position: "relative" }}>
          <input
            type="search"
            value={sidebarQuery}
            onChange={(e) => setSidebarQuery(e.target.value)}
            placeholder="Filter pages"
            aria-label="Filter component pages"
            style={{
              width: "100%",
              height: 32,
              padding: "0 10px 0 30px",
              borderRadius: 8,
              border: "1px solid #24242b",
              backgroundColor: "#121216",
              color: "#e4e4e7",
              fontSize: 12.5,
              outline: "none",
            }}
          />
          <svg
            width="13"
            height="13"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            style={{
              position: "absolute",
              left: 10,
              top: "50%",
              transform: "translateY(-50%)",
              color: "#71717a",
              pointerEvents: "none",
            }}
          >
            <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.4" />
            <path
              d="M10.5 10.5L14 14"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      <div>
        <button
          type="button"
          onClick={() => setGetStartedOpen((prev) => !prev)}
          aria-expanded={getStartedOpen}
          className="docs-section-label"
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            border: "none",
            background: "transparent",
            cursor: "pointer",
            textAlign: "left",
          }}
        >
          <span>Get Started</span>
          <svg
            width="11"
            height="11"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            style={{
              color: "#71717a",
              transform: getStartedOpen ? "rotate(0deg)" : "rotate(-90deg)",
              transition: "transform 160ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <path
              d="M4 6L8 10L12 6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {getStartedOpen && (
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <Link
              href="/introduction"
              className="docs-nav-item"
              data-active={activeHref === "/introduction"}
            >
              <span>Introduction</span>
            </Link>

            <div>
              <button
                type="button"
                onClick={() => setDocsOpen((prev) => !prev)}
                aria-expanded={docsOpen}
                className="docs-nav-item"
                data-active={isDocsRoute && !docsOpen}
                style={{
                  width: "100%",
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  textAlign: "left",
                }}
              >
                <span>Documentation</span>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  style={{
                    color: "#71717a",
                    transform: docsOpen ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 140ms ease",
                    flexShrink: 0,
                  }}
                >
                  <path
                    d="M4 6L8 10L12 6"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {docsOpen && (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    marginLeft: 12,
                    paddingLeft: 10,
                    borderLeft: "1px solid #24242b",
                    marginTop: 2,
                    marginBottom: 4,
                  }}
                >
                  <Link
                    href="/docs/react"
                    className="docs-nav-item"
                    data-active={activeHref === "/docs/react" || activeHref === "/docs"}
                    style={{ fontSize: 12.5, padding: "6px 10px" }}
                  >
                    <span>React</span>
                  </Link>
                  <Link
                    href="/docs/figma-make"
                    className="docs-nav-item"
                    data-active={activeHref === "/docs/figma-make"}
                    style={{ fontSize: 12.5, padding: "6px 10px" }}
                  >
                    <span>Figma Make</span>
                  </Link>
                </div>
              )}
            </div>

            <a href={installHref} className="docs-nav-item">
              <span>Installation</span>
            </a>
            <a href={usageHref} className="docs-nav-item">
              <span>Usage</span>
            </a>
            <a
              href="https://github.com/oneiroi-s/zombie-ui"
              target="_blank"
              rel="noopener noreferrer"
              className="docs-nav-item"
            >
              <span>GitHub</span>
            </a>
          </div>
        )}
      </div>

      <div>
        <button
          type="button"
          onClick={() => setComponentsOpen((prev) => !prev)}
          aria-expanded={componentsOpen}
          className="docs-section-label"
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            border: "none",
            background: "transparent",
            cursor: "pointer",
            textAlign: "left",
          }}
        >
          <span>Components</span>
          <svg
            width="11"
            height="11"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            style={{
              color: "#71717a",
              transform: componentsOpen ? "rotate(0deg)" : "rotate(-90deg)",
              transition: "transform 160ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <path
              d="M4 6L8 10L12 6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {componentsOpen && (
          <nav style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {filteredComponents.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="docs-nav-item"
                data-active={activeHref === item.href}
              >
                <span>{item.label}</span>
                {item.isNew && <span className="docs-new-badge">New</span>}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </aside>
  );
}
