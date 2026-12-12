"use client";

import { useCallback, useState } from "react";

/**
 * Tracks whether an <img> has fully loaded. Also handles images the browser
 * finished loading (e.g. from cache) before React hydrated, which would
 * otherwise never fire onLoad.
 */
export function useImageReady() {
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  const ref = useCallback((img: HTMLImageElement | null) => {
    if (img && img.complete) setStatus(img.naturalWidth > 0 ? "ready" : "error");
  }, []);

  return {
    status,
    imgProps: {
      ref,
      onLoad: () => setStatus("ready"),
      onError: () => setStatus("error"),
    },
  };
}

/** Resolves once the image at `src` has fully downloaded (false on error). */
export function preloadImage(src: string): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = src;
  });
}
