import { and, eq, sql } from "drizzle-orm";
import { db } from "./db";
import { ads } from "./schema";

export type AdPlacement =
  | "in_content"
  | "top_anchor"
  | "bottom_anchor"
  | "left_sidebar"
  | "right_sidebar"
  | "full_page"
  | "rewarded";

export type AdRecord = {
  id: string;
  imageUrl: string;
  partnerUrl: string;
  placement: string;
  aspectRatio: string;
  active: boolean;
  createdAt: Date;
};

export async function getRandomAd(
  placement: AdPlacement,
  aspectRatio?: string
): Promise<AdRecord | null> {
  const conditions = aspectRatio
    ? and(eq(ads.placement, placement), eq(ads.aspectRatio, aspectRatio), eq(ads.active, true))
    : and(eq(ads.placement, placement), eq(ads.active, true));

  const rows = await db
    .select()
    .from(ads)
    .where(conditions)
    .orderBy(sql`random()`)
    .limit(1);

  return rows[0] ?? null;
}

export async function getAdById(id: string): Promise<AdRecord | null> {
  const rows = await db.select().from(ads).where(eq(ads.id, id)).limit(1);
  return rows[0] ?? null;
}
