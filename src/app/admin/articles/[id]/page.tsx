import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { articles } from "@/lib/schema";
import { parseArticleContent } from "@/lib/content";
import ArticleForm from "@/components/admin/ArticleForm";

export default async function EditArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [article] = await db.select().from(articles).where(eq(articles.id, id)).limit(1);
  if (!article) notFound();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold text-slate-900">Edit Article</h1>
      <ArticleForm
        articleId={article.id}
        initialSlug={article.slug}
        initialCategoryId={article.categoryId}
        initialContent={parseArticleContent(article.content)}
        initialPublished={article.published}
        initialShowImages={article.showImages}
      />
    </div>
  );
}
