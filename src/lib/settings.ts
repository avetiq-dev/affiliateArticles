import { db } from "./db";
import { settings } from "./schema";
import { eq } from "drizzle-orm";

export type SiteSettings = {
  rewardedDelaySeconds: number;
  rewardedScrollPercent: number;
};

const DEFAULTS: SiteSettings = {
  rewardedDelaySeconds: 15,
  rewardedScrollPercent: 0,
};

export async function getSettings(): Promise<SiteSettings> {
  const [row] = await db.select().from(settings).where(eq(settings.id, "singleton")).limit(1);
  if (!row) return DEFAULTS;
  return {
    rewardedDelaySeconds: row.rewardedDelaySeconds,
    rewardedScrollPercent: row.rewardedScrollPercent,
  };
}

export async function updateSettings(values: Partial<SiteSettings>): Promise<SiteSettings> {
  const [row] = await db
    .update(settings)
    .set(values)
    .where(eq(settings.id, "singleton"))
    .returning();
  return {
    rewardedDelaySeconds: row.rewardedDelaySeconds,
    rewardedScrollPercent: row.rewardedScrollPercent,
  };
}
