import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { ads } from "@/lib/schema";
import { requireAuth } from "@/lib/apiAuth";

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const unauthorized = await requireAuth();
  if (unauthorized) return unauthorized;
  const { id } = await params;
  const body = await request.json();
  const { imageUrl, partnerUrl, placement, aspectRatio, active } = body;

  const [ad] = await db
    .update(ads)
    .set({ imageUrl, partnerUrl, placement, aspectRatio, active })
    .where(eq(ads.id, id))
    .returning();
  return NextResponse.json(ad);
}

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const unauthorized = await requireAuth();
  if (unauthorized) return unauthorized;
  const { id } = await params;

  await db.delete(ads).where(eq(ads.id, id));
  return NextResponse.json({ ok: true });
}
