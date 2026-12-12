import { desc, gte, sql } from "drizzle-orm";
import { db } from "./db";
import { visits } from "./schema";
import { yerevanDateKey } from "./time";

export async function getDashboardStats() {
  const [totalVisitsRows, uniqueVisitorRows, byCountry, byBrowser, byDevice, recentVisits] =
    await Promise.all([
      db.select({ count: sql<number>`count(*)::int` }).from(visits),
      db.selectDistinct({ visitorId: visits.visitorId }).from(visits),
      db
        .select({ country: visits.country, count: sql<number>`count(*)::int` })
        .from(visits)
        .groupBy(visits.country),
      db
        .select({ browser: visits.browser, count: sql<number>`count(*)::int` })
        .from(visits)
        .groupBy(visits.browser),
      db
        .select({ deviceType: visits.deviceType, count: sql<number>`count(*)::int` })
        .from(visits)
        .groupBy(visits.deviceType),
      db.select().from(visits).orderBy(desc(visits.createdAt)).limit(25),
    ]);

  const totalVisits = totalVisitsRows[0]?.count ?? 0;

  const fourteenDaysAgo = new Date();
  fourteenDaysAgo.setDate(fourteenDaysAgo.getDate() - 13);
  fourteenDaysAgo.setHours(0, 0, 0, 0);

  const recentWindowVisits = await db
    .select({ createdAt: visits.createdAt })
    .from(visits)
    .where(gte(visits.createdAt, fourteenDaysAgo));

  const dayBuckets: Record<string, number> = {};
  for (let i = 0; i < 14; i++) {
    const d = new Date(fourteenDaysAgo);
    d.setDate(d.getDate() + i);
    const key = yerevanDateKey(d);
    dayBuckets[key] = 0;
  }
  for (const v of recentWindowVisits) {
    const key = yerevanDateKey(v.createdAt);
    if (key in dayBuckets) dayBuckets[key]++;
  }
  const visitsByDay = Object.entries(dayBuckets).map(([date, count]) => ({ date, count }));

  return {
    totalVisits,
    uniqueVisitors: uniqueVisitorRows.length,
    byCountry: byCountry
      .map((c) => ({ name: c.country || "Unknown", count: c.count }))
      .sort((a, b) => b.count - a.count),
    byBrowser: byBrowser
      .map((b) => ({ name: b.browser || "Unknown", count: b.count }))
      .sort((a, b) => b.count - a.count),
    byDevice: byDevice
      .map((d) => ({ name: d.deviceType || "Unknown", count: d.count }))
      .sort((a, b) => b.count - a.count),
    visitsByDay,
    recentVisits,
  };
}
