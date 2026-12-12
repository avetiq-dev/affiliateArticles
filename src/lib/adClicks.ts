import { desc, gte, sql } from "drizzle-orm";
import { UAParser } from "ua-parser-js";
import geoip from "geoip-lite";
import { db } from "./db";
import { adClicks, ads } from "./schema";
import { yerevanDateKey } from "./time";

export async function recordAdClick(opts: {
  adId: string;
  placement: string | null;
  visitorId: string | null;
  locale: string | null;
  sourcePath: string | null;
  ip: string;
  userAgent: string;
  inApp: boolean;
}) {
  const parser = new UAParser(opts.userAgent);
  const geo = geoip.lookup(opts.ip);
  await db.insert(adClicks).values({
    adId: opts.adId,
    placement: opts.placement,
    visitorId: opts.visitorId,
    locale: opts.locale,
    sourcePath: opts.sourcePath,
    ip: opts.ip,
    country: geo?.country || "Unknown",
    browser: parser.getBrowser().name || "Unknown",
    os: parser.getOS().name || "Unknown",
    deviceType: parser.getDevice().type || "desktop",
    inApp: opts.inApp,
  });
}

export const CLICK_RANGES = [
  { value: "7", label: "7 days", days: 7 },
  { value: "30", label: "30 days", days: 30 },
  { value: "90", label: "90 days", days: 90 },
  { value: "all", label: "All time", days: null },
] as const;

export type ClickRange = (typeof CLICK_RANGES)[number]["value"];

function countBy<T>(rows: T[], key: (r: T) => string | null | undefined) {
  const map = new Map<string, number>();
  for (const r of rows) {
    const k = key(r) || "Unknown";
    map.set(k, (map.get(k) ?? 0) + 1);
  }
  return [...map.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}

export async function getAdClickReport(range: ClickRange) {
  const days = CLICK_RANGES.find((r) => r.value === range)?.days ?? 30;
  let since: Date | null = null;
  if (days) {
    since = new Date();
    since.setDate(since.getDate() - (days - 1));
    since.setHours(0, 0, 0, 0);
  }

  const [rows, allAds] = await Promise.all([
    db
      .select()
      .from(adClicks)
      .where(since ? gte(adClicks.createdAt, since) : sql`true`)
      .orderBy(desc(adClicks.createdAt)),
    db.select().from(ads),
  ]);

  const adMap = new Map(allAds.map((a) => [a.id, a]));

  // Per-ad totals
  const perAd = new Map<
    string,
    { clicks: number; visitors: Set<string>; lastClick: Date; placement: string | null }
  >();
  for (const r of rows) {
    let entry = perAd.get(r.adId);
    if (!entry) {
      entry = { clicks: 0, visitors: new Set(), lastClick: r.createdAt, placement: r.placement };
      perAd.set(r.adId, entry);
    }
    entry.clicks++;
    entry.visitors.add(r.visitorId || r.ip);
    if (r.createdAt > entry.lastClick) entry.lastClick = r.createdAt;
  }
  const byAd = [...perAd.entries()]
    .map(([adId, e]) => {
      const ad = adMap.get(adId);
      return {
        adId,
        imageUrl: ad?.imageUrl ?? null,
        partnerUrl: ad?.partnerUrl ?? null,
        placement: ad?.placement ?? e.placement ?? "unknown",
        active: ad?.active ?? false,
        deleted: !ad,
        clicks: e.clicks,
        uniqueVisitors: e.visitors.size,
        lastClick: e.lastClick,
      };
    })
    .sort((a, b) => b.clicks - a.clicks);

  // Clicks per day (last up to 30 days for chart readability)
  const chartDays = Math.min(days ?? 30, 30);
  const start = new Date();
  start.setDate(start.getDate() - (chartDays - 1));
  start.setHours(0, 0, 0, 0);
  const buckets: Record<string, number> = {};
  for (let i = 0; i < chartDays; i++) {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    buckets[yerevanDateKey(d)] = 0;
  }
  for (const r of rows) {
    const k = yerevanDateKey(r.createdAt);
    if (k in buckets) buckets[k]++;
  }
  const clicksByDay = Object.entries(buckets).map(([date, count]) => ({
    date: date.slice(5),
    count,
  }));

  const uniqueVisitors = new Set(rows.map((r) => r.visitorId || r.ip)).size;

  return {
    totalClicks: rows.length,
    uniqueVisitors,
    adsClicked: byAd.length,
    chartDays,
    clicksByDay,
    byAd,
    byPlacement: countBy(rows, (r) => adMap.get(r.adId)?.placement ?? r.placement),
    byCountry: countBy(rows, (r) => r.country),
    byDevice: countBy(rows, (r) => r.deviceType),
    bySource: countBy(rows, (r) => r.sourcePath).slice(0, 10),
    inAppClicks: rows.filter((r) => r.inApp).length,
    recent: rows.slice(0, 30).map((r) => ({
      ...r,
      imageUrl: adMap.get(r.adId)?.imageUrl ?? null,
    })),
  };
}
