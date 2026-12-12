import { notFound } from "next/navigation";
import { and, desc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { articles, categories } from "@/lib/schema";
import { isLocale, t, type Locale } from "@/lib/i18n";
import { parseArticleContent, parseCategoryTranslations } from "@/lib/content";
import ArticleCard from "@/components/ArticleCard";
import AdSlot from "@/components/AdSlot";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;

  const [category] = await db.select().from(categories).where(eq(categories.slug, slug)).limit(1);
  if (!category) notFound();

  const categoryName = parseCategoryTranslations(category.translations)[locale].name;

  const articleRows = await db
    .select()
    .from(articles)
    .where(and(eq(articles.published, true), eq(articles.categoryId, category.id)))
    .orderBy(desc(articles.createdAt));

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900 mb-6">{categoryName}</h1>
      {articleRows.length === 0 ? (
        <p className="text-slate-500">{t(locale, "no_articles")}</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {articleRows.flatMap((a, i) => {
            const fullContent = parseArticleContent(a.content);
            const content = fullContent[locale];
            const nodes = [
              <ArticleCard
                key={a.id}
                locale={locale}
                slug={a.slug}
                title={content.title}
                intro={content.intro}
                categoryName={categoryName}
                categorySlug={category.slug}
                createdAt={a.createdAt}
                coverImage={a.showImages ? fullContent.images?.cover : undefined}
                showImage={a.showImages}
              />,
            ];
            if ((i + 1) % 4 === 0) {
              nodes.push(
                <div key={`ad-${i}`} className="sm:col-span-2 lg:col-span-3">
                  <AdSlot locale={locale} variant="banner" />
                </div>
              );
            }
            return nodes;
          })}
        </div>
      )}
    </div>
  );
}
