"use client";

import type { Locale } from "@/lib/i18n";
import { t } from "@/lib/i18n";
import type { AdRecord } from "@/lib/ads";
import { adHref } from "@/lib/adLink";
import DismissibleAd from "./DismissibleAd";

export const TOP_ANCHOR_HEIGHT_PX = 96;
export const BOTTOM_ANCHOR_HEIGHT_PX = 96;

const CONFIG = {
  top_anchor: {
    wrapperClassName:
      "fixed top-0 inset-x-0 z-40 h-24 flex justify-center items-center bg-white/95 backdrop-blur-sm border-b border-slate-200 px-2",
    imgClassName: "h-24 w-auto max-w-full object-contain rounded-sm",
    labelStyle: "badge" as const,
  },
  bottom_anchor: {
    wrapperClassName:
      "fixed bottom-0 inset-x-0 z-40 h-24 flex justify-center items-center bg-white/95 backdrop-blur-sm border-t border-slate-200 px-2",
    imgClassName: "h-24 w-auto max-w-full object-contain rounded-sm",
    labelStyle: "badge" as const,
  },
  left_sidebar: {
    wrapperClassName: "hidden xl:block fixed left-4 top-1/2 -translate-y-1/2 z-20 w-40",
    imgClassName: "w-full h-auto object-cover rounded-lg shadow-lg",
    labelStyle: "above" as const,
  },
  right_sidebar: {
    wrapperClassName: "hidden xl:block fixed right-4 top-1/2 -translate-y-1/2 z-20 w-40",
    imgClassName: "w-full h-auto object-cover rounded-lg shadow-lg",
    labelStyle: "above" as const,
  },
};

export default function FixedAdSlot({
  locale,
  placement,
  ad,
}: {
  locale: Locale;
  placement: keyof typeof CONFIG;
  ad: AdRecord | null;
}) {
  if (!ad) return null;
  const config = CONFIG[placement];

  return (
    <DismissibleAd
      imageUrl={ad.imageUrl}
      partnerUrl={adHref(ad.id, locale)}
      label={t(locale, "ad_placeholder")}
      closeLabel={t(locale, "ad_close")}
      wrapperClassName={config.wrapperClassName}
      imgClassName={config.imgClassName}
      labelStyle={config.labelStyle}
      onClose={
        placement === "top_anchor"
          ? () => window.dispatchEvent(new Event("top-anchor-dismissed"))
          : undefined
      }
    />
  );
}
