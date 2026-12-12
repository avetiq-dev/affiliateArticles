import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAdById } from "@/lib/ads";
import { defaultLocale, getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { isFacebookBotRequest } from "@/lib/facebookBot";
import AdBridge from "./AdBridge";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "AnythingNeat",
  robots: { index: false, follow: false },
};

function isSafeUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export default async function GoPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ lang?: string | string[] }>;
}) {
  const [{ id }, { lang }] = await Promise.all([params, searchParams]);
  const rawLang = Array.isArray(lang) ? lang[0] : lang;
  const locale: Locale = rawLang && isLocale(rawLang) ? rawLang : defaultLocale;

  // Bots never see the ad bridge (and never fire an AddToCart event).
  if (await isFacebookBotRequest()) redirect(`/${locale}`);

  const ad = await getAdById(id);
  if (!ad || !isSafeUrl(ad.partnerUrl)) redirect(`/${locale}`);

  const dict = getDictionary(locale);
  const keys = [
    "go_inapp_title",
    "go_inapp_text",
    "go_open_browser",
    "go_copy_link",
    "go_copied",
    "go_inapp_hint_ios",
    "go_inapp_hint_android",
    "go_redirect_title",
    "go_redirect_text",
    "go_continue",
    "go_back",
    "siteName",
  ] as const;
  const labels = Object.fromEntries(keys.map((k) => [k, dict[k] ?? k])) as Record<
    (typeof keys)[number],
    string
  >;

  return <AdBridge
      adId={ad.id}
      pixelId={process.env.FB_PIXEL_ID}
      partnerUrl={ad.partnerUrl} homeHref={`/${locale}`} labels={labels} />;
}
