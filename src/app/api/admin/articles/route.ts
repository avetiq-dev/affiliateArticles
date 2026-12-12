import { NextRequest, NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { articles, categories } from "@/lib/schema";
import { requireAuth } from "@/lib/apiAuth";

export async function GET() {
  const unauthorized = await requireAuth();
  if (unauthorized) return unauthorized;
  const rows = await db
    .select({ article: articles, category: categories })
    .from(articles)
    .innerJoin(categories, eq(articles.categoryId, categories.id))
    .orderBy(desc(articles.createdAt));
  return NextResponse.json(rows.map(({ article, category }) => ({ ...article, category })));
}

export async function POST(request: NextRequest) {
  const unauthorized = await requireAuth();
  if (unauthorized) return unauthorized;

  const body = await request.json();
  const { slug, categoryId, content, published, showImages } = body;
  if (!slug || !categoryId || !content) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const [article] = await db
    .insert(articles)
    .values({
      slug,
      categoryId,
      content: JSON.stringify(content),
      published: published ?? true,
      showImages: showImages ?? false,
    })
    .returning();
  return NextResponse.json(article);
}
