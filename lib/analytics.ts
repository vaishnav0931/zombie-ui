"use client";

export type AnalyticsComponentId =
  | "landing"
  | "silk-designs-card"
  | "growth-poster"
  | "paper-burn"
  | "pixel-prompt-button"
  | "heat-distortion"
  | "button-studio";

export interface GaEventParams {
  component_id?: AnalyticsComponentId | string;
  button_name?: string;
  source?: "landing" | "hero" | "playground" | "header" | "studio";
  label?: string;
  value?: number;
  [key: string]: string | number | boolean | undefined;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const GTM_ID = "GTM-TWRS683L";

export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "G-V5C5TSWCSP";

/**
 * Send an event via window.gtag (or push directly to dataLayer for GTM-TWRS683L).
 */
export function trackGaEvent(eventName: string, params: GaEventParams = {}) {
  if (typeof window === "undefined") return;

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...params,
  });
}

/**
 * Track a user click or interaction on a specific component and button.
 */
export function trackComponentButton(
  componentId: AnalyticsComponentId | string,
  buttonName: string,
  extra: Omit<GaEventParams, "component_id" | "button_name"> = {}
) {
  trackGaEvent("component_button_click", {
    component_id: componentId,
    button_name: buttonName,
    ...extra,
  });
}

/**
 * Map a Next.js pathname to a canonical component_id for GA4 reporting.
 */
export function getComponentIdFromPath(pathname: string): AnalyticsComponentId {
  if (pathname.includes("silk-designs-card")) return "silk-designs-card";
  if (pathname.includes("growth-poster")) return "growth-poster";
  if (pathname.includes("paper-burn")) return "paper-burn";
  if (pathname.includes("pixel-prompt-button")) return "pixel-prompt-button";
  if (pathname.includes("heat-distortion")) return "heat-distortion";
  if (pathname.startsWith("/test")) return "button-studio";
  return "landing";
}
