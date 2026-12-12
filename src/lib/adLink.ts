/**
 * Link used by every ad on the site. It points to the /go bridge page instead
 * of the partner directly, so visitors inside the Facebook/Instagram in-app
 * browser can be asked to open the link in their real browser first.
 */
export function adHref(adId: string, locale: string): string {
  return `/go/${encodeURIComponent(adId)}?lang=${encodeURIComponent(locale)}`;
}
