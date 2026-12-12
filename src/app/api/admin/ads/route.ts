import { NextRequest, NextResponse } from "next/server";
import { desc } from "drizzle-orm";
import { db } from "@/lib/db";
import { ads } from "@/lib/schema";
import { requireAuth } from "@/lib/apiAuth";

export async function GET() {
  const unauthorized = await requireAuth();
  if (unauthorized) return unauthorized;
  const rows = await db.select().from(ads).orderBy(desc(ads.createdAt));
  return NextResponse.json(rows);
}

export async function POST(request: NextRequest) {
  const unauthorized = await requireAuth();
  if (unauthorized) return unauthorized;

  const body = await request.json();
  const { imageUrl, partnerUrl, placement, aspectRatio, active } = body;
  if (!imageUrl || !partnerUrl || !placement || !aspectRatio) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const [ad] = await db
    .insert(ads)
    .values({ imageUrl, partnerUrl, placement, aspectRatio, active: active ?? true })
    .returning();
  return NextResponse.json(ad);
}
