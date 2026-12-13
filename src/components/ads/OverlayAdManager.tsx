"use client";

import { useEffect, useState } from "react";
import type { AdRecord } from "@/lib/ads";
import { adHref } from "@/lib/adLink";
import { preloadImage } from "./useImageReady";

const FULL_PAGE_SHOW_DELAY_MS = 1500;
const FULL_PAGE_AUTO_DISMISS_MS = 8000;
const REWARDED_CLOSE_DELAY_MS = 5000;
const REWARDED_AUTO_DISMISS_MS = 20000;

export default function OverlayAdManager({
  fullPageAd,
  rewardedAd,
  label,
  closeLabel,
  locale,
  rewardedDelaySeconds,
  rewardedScrollPercent,
}: {
  fullPageAd: AdRecord | null;
  rewardedAd: AdRecord | null;
  label: string;
  closeLabel: string;
  locale: string;
  rewardedDelaySeconds: number;
  rewardedScrollPercent: number;
}) {
  const [active, setActive] = useState<{ ad: AdRecord; kind: "full_page" | "rewarded" } | null>(
    null
  );
  const [canClose, setCanClose] = useState(true);
  const [closeCountdown, setCloseCountdown] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let rewardedShown = false;
    let fullPageTimer: ReturnType<typeof setTimeout> | undefined;
    let rewardedTimer: ReturnType<typeof setTimeout> | undefined;

    if (fullPageAd) {
      const delay = new Promise<void>((resolve) => {
        fullPageTimer = setTimeout(resolve, FULL_PAGE_SHOW_DELAY_MS);
      });
      Promise.all([preloadImage(fullPageAd.imageUrl), delay]).then(([loaded]) => {
        if (cancelled || rewardedShown || !loaded) return;
        setActive({ ad: fullPageAd, kind: "full_page" });
        setCanClose(true);
      });
    }

    let delayPassed = false;
    let scrolledEnough = rewardedScrollPercent <= 0;
    let imageLoaded = false;

    const tryShow = () => {
      if (!rewardedAd || cancelled || rewardedShown || !delayPassed || !scrolledEnough || !imageLoaded) {
        return;
      }
      rewardedShown = true;
      setActive({ ad: rewardedAd, kind: "rewarded" });
      setCanClose(false);
    };

    const scheduleRewarded = () => {
      const navigation = performance.getEntriesByType("navigation")[0] as
        | PerformanceNavigationTiming
        | undefined;
      const elapsed = navigation?.loadEventEnd ? performance.now() - navigation.loadEventEnd : 0;
      rewardedTimer = setTimeout(() => {
        delayPassed = true;
        tryShow();
      }, Math.max(0, rewardedDelaySeconds * 1000 - elapsed));
    };

    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? window.scrollY / scrollable : 1;
      if (progress >= rewardedScrollPercent / 100) {
        scrolledEnough = true;
        window.removeEventListener("scroll", onScroll);
        tryShow();
      }
    };

    if (rewardedAd) {
      preloadImage(rewardedAd.imageUrl).then((loaded) => {
        imageLoaded = loaded;
        tryShow();
      });

      if (document.readyState === "complete") {
        scheduleRewarded();
      } else {
        window.addEventListener("load", scheduleRewarded, { once: true });
      }

      if (!scrolledEnough) {
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
      }
    }

    return () => {
      cancelled = true;
      clearTimeout(fullPageTimer);
      clearTimeout(rewardedTimer);
      window.removeEventListener("load", scheduleRewarded);
      window.removeEventListener("scroll", onScroll);
    };
  }, [fullPageAd, rewardedAd, rewardedDelaySeconds, rewardedScrollPercent]);

  useEffect(() => {
    if (!active) return;

    const timers: ReturnType<typeof setTimeout>[] = [];
    if (active.kind === "rewarded") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCloseCountdown(Math.ceil(REWARDED_CLOSE_DELAY_MS / 1000));
      const interval = setInterval(() => {
        setCloseCountdown((n) => Math.max(0, n - 1));
      }, 1000);
      timers.push(setTimeout(() => clearInterval(interval), REWARDED_CLOSE_DELAY_MS));
      timers.push(setTimeout(() => setCanClose(true), REWARDED_CLOSE_DELAY_MS));
      timers.push(setTimeout(() => setActive(null), REWARDED_AUTO_DISMISS_MS));
      return () => {
        clearInterval(interval);
        timers.forEach(clearTimeout);
      };
    }

    timers.push(setTimeout(() => setActive(null), FULL_PAGE_AUTO_DISMISS_MS));
    return () => timers.forEach(clearTimeout);
  }, [active]);

  if (!active) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 p-4">
      <div className="relative max-w-lg w-full flex flex-col items-center gap-2">
        <span className="self-start text-[10px] font-semibold uppercase tracking-widest text-white/70">
          {label}
        </span>
        <button
          onClick={() => canClose && setActive(null)}
          aria-label={closeLabel}
          disabled={!canClose}
          aria-live="polite"
          className={`absolute -top-8 right-0 flex items-center justify-center w-8 h-8 rounded-full text-sm font-semibold shadow transition-colors ${
            canClose
              ? "bg-white text-slate-800 hover:bg-slate-100"
              : "bg-white/70 text-slate-700 cursor-not-allowed"
          }`}
        >
          {canClose ? "×" : closeCountdown}
        </button>
        <a
          href={adHref(active.ad.id, locale)}
          rel="sponsored noopener noreferrer"
          target="_blank"
          className="block max-h-[80vh]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={active.ad.imageUrl}
            alt=""
            className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
          />
        </a>
        {active.kind === "rewarded" && (
          <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-[width] duration-1000 ease-linear"
              style={{
                width: canClose
                  ? "100%"
                  : `${
                      (1 - closeCountdown / Math.ceil(REWARDED_CLOSE_DELAY_MS / 1000)) * 100
                    }%`,
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
