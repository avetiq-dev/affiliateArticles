"use client";

import { useEffect, useState } from "react";
import type { AdRecord } from "@/lib/ads";

const FULL_PAGE_SHOW_DELAY_MS = 1500;
const FULL_PAGE_AUTO_DISMISS_MS = 8000;
const REWARDED_MIN_DELAY_MS = 5000;
const REWARDED_SCROLL_THRESHOLD = 0.5;
const REWARDED_CLOSE_DELAY_MS = 5000;
const REWARDED_AUTO_DISMISS_MS = 20000;

export default function OverlayAdManager({
  fullPageAd,
  rewardedAd,
  label,
  closeLabel,
}: {
  fullPageAd: AdRecord | null;
  rewardedAd: AdRecord | null;
  label: string;
  closeLabel: string;
}) {
  const [active, setActive] = useState<{ ad: AdRecord; kind: "full_page" | "rewarded" } | null>(
    null
  );
  const [canClose, setCanClose] = useState(true);
  const [closeCountdown, setCloseCountdown] = useState(0);

  useEffect(() => {
    let chosen: { ad: AdRecord; kind: "full_page" | "rewarded" } | null = null;
    if (fullPageAd) {
      chosen = { ad: fullPageAd, kind: "full_page" };
    } else if (rewardedAd) {
      chosen = { ad: rewardedAd, kind: "rewarded" };
    }
    if (!chosen) return;

    if (chosen.kind === "full_page") {
      const showTimer = setTimeout(() => {
        setActive(chosen);
        setCanClose(true);
      }, FULL_PAGE_SHOW_DELAY_MS);
      return () => clearTimeout(showTimer);
    }

    let minDelayPassed = false;
    let scrolledEnough = false;
    let shown = false;

    const tryShow = () => {
      if (shown || !minDelayPassed || !scrolledEnough) return;
      shown = true;
      setActive(chosen);
      setCanClose(false);
    };

    const minDelayTimer = setTimeout(() => {
      minDelayPassed = true;
      tryShow();
    }, REWARDED_MIN_DELAY_MS);

    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? window.scrollY / scrollable : 1;
      if (progress >= REWARDED_SCROLL_THRESHOLD) {
        scrolledEnough = true;
        tryShow();
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      clearTimeout(minDelayTimer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [fullPageAd, rewardedAd]);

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
          href={active.ad.partnerUrl}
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
