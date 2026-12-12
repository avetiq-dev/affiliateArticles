import type { Locale } from "@/lib/i18n";
import { t } from "@/lib/i18n";
import { getRandomAd } from "@/lib/ads";
import { adHref } from "@/lib/adLink";
import { isFacebookBotRequest } from "@/lib/facebookBot";
import InlineAdLink from "@/components/ads/InlineAdLink";

export default async function AdSlot({
  locale,
}: {
  locale: Locale;
  variant?: "banner" | "square" | "inline";
}) {
  const sizeClasses = "w-full aspect-[768/192] max-h-48";

  // No ads (not even the placeholder box) for Facebook / Meta bots.
  if (await isFacebookBotRequest()) return null;

  const ad = await getRandomAd("in_content", "banner_wide");

  if (ad) {
    // Shown only once the banner image has fully loaded.
    return (
      <InlineAdLink
        href={adHref(ad.id, locale)}
        imageUrl={ad.imageUrl}
        label={t(locale, "ad_placeholder")}
        imgClassName={`${sizeClasses} rounded-lg bg-slate-100 object-contain hover:opacity-90 transition-opacity`}
      />
    );
  }

  return (
    <div className="flex flex-col gap-1">
      <span className="self-start text-[10px] font-semibold uppercase tracking-widest text-slate-400">
        {t(locale, "ad_placeholder")}
      </span>
      <div
        className={`${sizeClasses} flex flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed border-slate-300 bg-slate-100 text-slate-400 hover:border-slate-400 transition-colors`}
      >
        <span className="text-[11px]">{t(locale, "ad_placeholder_sub")}</span>
      </div>
    </div>
  );
}
