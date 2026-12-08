import type { Metadata } from "next";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { BASE_SEO_KEYWORDS, SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Interactive React Shaders, Buttons & Figma UI Kit`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Copy-paste React and TypeScript UI components featuring real-time WebGL shaders, animated SVG buttons, interactive studio playgrounds, and 1-click Figma SVG & PNG export.",
  keywords: BASE_SEO_KEYWORDS,
  authors: [{ name: "Vaishnav" }],
  creator: "Vaishnav",
  publisher: SITE_NAME,
  applicationName: SITE_NAME,
  category: "Developer Tools",
  icons: {
    icon: "/logo.jpg",
    apple: "/logo.jpg",
  },
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Interactive React Shaders, Buttons & Figma UI Kit`,
    description:
      "Tune WebGL silk shaders, paper burn buttons, pixel mosaics, heat distortion, and editorial posters live in the browser, then copy React TSX or export to Figma.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Interactive React Shaders, Buttons & Figma UI Kit`,
    description:
      "Zero-dependency React + TypeScript components with live WebGL/SVG playgrounds and 1-click Figma export.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: SITE_NAME,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Web",
    url: SITE_URL,
    description:
      "Zero-dependency React and TypeScript component library with interactive WebGL shader playgrounds and 1-click Figma SVG/PNG export.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  return (
    <html lang="en">
      <body>
        <GoogleAnalytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
