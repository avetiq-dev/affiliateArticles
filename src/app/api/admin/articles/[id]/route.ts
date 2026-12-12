import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { articles, categories } from "@/lib/schema";
import { requireAuth } from "@/lib/apiAuth";

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const unauthorized = await requireAuth();
  if (unauthorized) return unauthorized;
  const { id } = await params;
  const [row] = await db
    .select({ article: articles, category: categories })
    .from(articles)
    .innerJoin(categories, eq(articles.categoryId, categories.id))
    .where(eq(articles.id, id))
    .limit(1);
  if (!row) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ...row.article, category: row.category });
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const unauthorized = await requireAuth();
  if (unauthorized) return unauthorized;
  const { id } = await params;
  const body = await request.json();
  const { slug, categoryId, content, published, showImages } = body;

  const [article] = await db
    .update(articles)
    .set({
      slug,
      categoryId,
      content: JSON.stringify(content),
      published,
      showImages: showImages ?? false,
    })
    .where(eq(articles.id, id))
    .returning();
  return NextResponse.json(article);
}

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const unauthorized = await requireAuth();
  if (unauthorized) return unauthorized;
  const { id } = await params;
  await db.delete(articles).where(eq(articles.id, id));
  return NextResponse.json({ ok: true });
}
