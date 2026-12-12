"use client";

import { useEffect, useState } from "react";
import { trackAdClick, trackPageView } from "@/lib/fbPixel";

const REDIRECT_SECONDS = 3;

// User agents of the built-in browsers in the Facebook, Messenger and Instagram apps.
const IN_APP_RE = /FBAN|FBAV|FB_IAB|FBIOS|FB4A|FBSV|Messenger|Instagram/i;

type Env = "detecting" | "in_app_ios" | "in_app_android" | "in_app_other" | "browser";

function detect(): Env {
  const ua = navigator.userAgent || "";
  if (!IN_APP_RE.test(ua)) return "browser";
  if (/Android/i.test(ua)) return "in_app_android";
  if (/iPhone|iPad|iPod/i.test(ua)) return "in_app_ios";
  return "in_app_other";
}

export default function AdBridge({
  adId,
  pixelId,
  partnerUrl,
  homeHref,
  labels,
}: {
  adId: string;
  pixelId?: string;
  partnerUrl: string;
  homeHref: string;
  labels: Record<string, string>;
}) {
  const [env, setEnv] = useState<Env>("detecting");
  const [seconds, setSeconds] = useState(REDIRECT_SECONDS);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEnv(detect());

    // This page is only reached by clicking an ad, so report the click to
    // Facebook as AddToCart. The URL is then marked as tracked, so opening the
    // same link in the real browser (via the in-app window) doesn't count twice.
    const url = new URL(window.location.href);
    trackPageView(pixelId);
    if (!url.searchParams.has("tracked")) {
      trackAdClick(pixelId, adId);
      // Also count the click in our own ad-click report.
      fetch("/api/track/ad-click", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          adId,
          locale: homeHref.replace(/^\//, ""),
          source: document.referrer || null,
          inApp: IN_APP_RE.test(navigator.userAgent || ""),
        }),
      }).catch(() => {});
      url.searchParams.set("tracked", "1");
      window.history.replaceState(null, "", url.toString());
    }
  }, [adId, pixelId, homeHref]);

  // In a real browser: visible countdown, then go to the partner.
  useEffect(() => {
    if (env !== "browser") return;
    const interval = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000);
    const timer = setTimeout(() => window.location.replace(partnerUrl), REDIRECT_SECONDS * 1000);
    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [env, partnerUrl]);

  function openInBrowser() {
    const here = window.location.href;
    if (env === "in_app_android") {
      // Android intent link: hands this page to the system browser (Chrome),
      // falling back to the same URL if Chrome isn't available.
      const url = new URL(here);
      window.location.href =
        `intent://${url.host}${url.pathname}${url.search}#Intent;scheme=https;` +
        `package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(here)};end`;
    } else if (env === "in_app_ios") {
      // iOS 17+ opens Safari for this scheme; older versions ignore it, so the
      // on-screen "•••" instructions remain the fallback.
      window.location.href = `x-safari-${here}`;
    } else {
      window.open(here, "_blank");
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      const input = document.createElement("input");
      input.value = window.location.href;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  const inApp = env.startsWith("in_app");

  return (
    <div className="flex-1 flex items-center justify-center bg-slate-100 p-4 min-h-screen">
      {env === "detecting" && (
        <div className="w-8 h-8 rounded-full border-4 border-slate-300 border-t-slate-700 animate-spin" />
      )}

      {env === "browser" && (
        <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl text-center flex flex-col gap-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            {labels.siteName}
          </p>
          <h1 className="text-xl font-bold text-slate-900">{labels.go_redirect_title}</h1>
          <p className="text-slate-600" aria-live="polite">
            {labels.go_redirect_text.replace("{s}", String(seconds))}
          </p>
          <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-slate-800 rounded-full transition-[width] duration-1000 ease-linear"
              style={{ width: `${((REDIRECT_SECONDS - seconds) / REDIRECT_SECONDS) * 100}%` }}
            />
          </div>
          <a
            href={partnerUrl}
            rel="sponsored noopener"
            className="rounded-lg bg-slate-900 px-5 py-3 font-semibold text-white hover:bg-slate-700"
          >
            {labels.go_continue}
          </a>
          <a href={homeHref} className="text-sm text-slate-500 underline">
            {labels.go_back}
          </a>
        </div>
      )}

      {inApp && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 p-4"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl text-center flex flex-col gap-4">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-2xl">
              🌐
            </div>
            <h1 className="text-xl font-bold text-slate-900">{labels.go_inapp_title}</h1>
            <p className="text-slate-600">{labels.go_inapp_text}</p>
            <button
              onClick={openInBrowser}
              className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
            >
              {labels.go_open_browser}
            </button>
            <button
              onClick={copyLink}
              className="rounded-lg border border-slate-300 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50"
            >
              {copied ? labels.go_copied : labels.go_copy_link}
            </button>
            <p className="text-sm text-slate-500">
              {env === "in_app_android" ? labels.go_inapp_hint_android : labels.go_inapp_hint_ios}
            </p>
            <a href={homeHref} className="text-sm text-slate-500 underline">
              {labels.go_back}
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
