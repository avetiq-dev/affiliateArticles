import { notFound } from "next/navigation";
import { isLocale, type Locale, t } from "@/lib/i18n";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import VisitTracker from "@/components/VisitTracker";
import FacebookPixel from "@/components/FacebookPixel";
import FixedAdSlot, {
  TOP_ANCHOR_HEIGHT_PX,
  BOTTOM_ANCHOR_HEIGHT_PX,
} from "@/components/ads/FixedAdSlot";
import OverlayAdManager from "@/components/ads/OverlayAdManager";
import { getRandomAd } from "@/lib/ads";
import { isFacebookBotRequest } from "@/lib/facebookBot";
import { getSettings } from "@/lib/settings";

// Pages read articles and ads from the database, so render them per request
// instead of at build time (the database isn't reachable during the build).
export const dynamic = "force-dynamic";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;

  // Facebook / Meta bots and reviewers get the page without any ads.
  const hideAds = await isFacebookBotRequest();
  const noAds = Promise.resolve(null);

  const [topAd, bottomAd, leftAd, rightAd, fullPageAd, rewardedAd] = hideAds
    ? await Promise.all([noAds, noAds, noAds, noAds, noAds, noAds])
    : await Promise.all([
        getRandomAd("top_anchor", "banner_thin"),
        getRandomAd("bottom_anchor", "banner_wide"),
        getRandomAd("left_sidebar", "portrait"),
        getRandomAd("right_sidebar", "portrait"),
        getRandomAd("full_page", "portrait"),
        getRandomAd("rewarded", "portrait"),
      ]);
  const { rewardedDelaySeconds, rewardedScrollPercent } = await getSettings();

  return (
    <div
      className="flex flex-col min-h-screen"
      style={{ paddingBottom: bottomAd ? BOTTOM_ANCHOR_HEIGHT_PX : 0 }}
    >
      <VisitTracker locale={locale} />
      <FacebookPixel pixelId={process.env.FB_PIXEL_ID} />
      <FixedAdSlot locale={locale} placement="top_anchor" ad={topAd} />
      <Header locale={locale} topOffsetPx={topAd ? TOP_ANCHOR_HEIGHT_PX : 0} />
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-8">
        {children}
      </main>
      <Footer locale={locale} />
      <FixedAdSlot locale={locale} placement="bottom_anchor" ad={bottomAd} />
      <FixedAdSlot locale={locale} placement="left_sidebar" ad={leftAd} />
      <FixedAdSlot locale={locale} placement="right_sidebar" ad={rightAd} />
      <OverlayAdManager
        fullPageAd={fullPageAd}
        rewardedAd={rewardedAd}
        label={t(locale, "ad_placeholder")}
        closeLabel={t(locale, "ad_close")}
        locale={locale}
        rewardedDelaySeconds={rewardedDelaySeconds}
        rewardedScrollPercent={rewardedScrollPercent}
      />
    </div>
  );
}
