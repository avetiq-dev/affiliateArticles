"use client";

// Minimal Meta (Facebook) Pixel loader. Equivalent to Meta's standard base
// code, but callable from React so events never fire before the pixel exists.

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: Fbq;
  loaded: boolean;
  version: string;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
    __fbPixelInit?: Record<string, true>;
  }
}

export function initPixel(pixelId: string | undefined): boolean {
  if (!pixelId || typeof window === "undefined") return false;

  if (!window.fbq) {
    const fbq = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue.push(args);
    } as Fbq;
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.queue = [];
    window.fbq = fbq;
    if (!window._fbq) window._fbq = fbq;

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
  }

  window.__fbPixelInit ??= {};
  if (!window.__fbPixelInit[pixelId]) {
    window.fbq("init", pixelId);
    window.__fbPixelInit[pixelId] = true;
  }
  return true;
}

export function trackPageView(pixelId: string | undefined) {
  if (initPixel(pixelId)) window.fbq!("track", "PageView");
}

/** Sends a standard AddToCart event for a click on one of the site's ads. */
export function trackAdClick(pixelId: string | undefined, adId: string) {
  if (!initPixel(pixelId)) return;
  window.fbq!(
    "track",
    "AddToCart",
    { content_ids: [adId], content_type: "product", content_name: `ad_${adId}` },
    { eventID: `adclick_${adId}_${Date.now()}` }
  );
}
