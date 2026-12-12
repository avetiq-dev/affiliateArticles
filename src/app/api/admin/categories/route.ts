import { NextRequest, NextResponse } from "next/server";
import { asc } from "drizzle-orm";
import { db } from "@/lib/db";
import { categories } from "@/lib/schema";
import { requireAuth } from "@/lib/apiAuth";

export async function GET() {
  const unauthorized = await requireAuth();
  if (unauthorized) return unauthorized;
  const rows = await db.select().from(categories).orderBy(asc(categories.createdAt));
  return NextResponse.json(rows);
}

export async function POST(request: NextRequest) {
  const unauthorized = await requireAuth();
  if (unauthorized) return unauthorized;

  const body = await request.json();
  const { slug, translations } = body;
  if (!slug || !translations) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const [category] = await db
    .insert(categories)
    .values({ slug, translations: JSON.stringify(translations) })
    .returning();
  return NextResponse.json(category);
}
