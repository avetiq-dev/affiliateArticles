import { desc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { articles, categories } from "@/lib/schema";
import { isLocale, t, type Locale } from "@/lib/i18n";
import { parseArticleContent, parseCategoryTranslations } from "@/lib/content";
import ArticleCard from "@/components/ArticleCard";
import AdSlot from "@/components/AdSlot";
import { notFound } from "next/navigation";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;

  const rows = await db
    .select({ article: articles, category: categories })
    .from(articles)
    .innerJoin(categories, eq(articles.categoryId, categories.id))
    .where(eq(articles.published, true))
    .orderBy(desc(articles.createdAt));

  if (rows.length === 0) {
    return <p className="text-center text-slate-500 py-20">{t(locale, "no_articles")}</p>;
  }

  const cards = rows.map(({ article: a, category: c }) => {
    const fullContent = parseArticleContent(a.content);
    const content = fullContent[locale];
    const categoryName = parseCategoryTranslations(c.translations)[locale].name;
    return { article: a, category: c, content, categoryName, coverImage: fullContent.images?.cover };
  });

  const items: React.ReactNode[] = [];
  cards.forEach(({ article, category, content, categoryName, coverImage }, i) => {
    items.push(
      <ArticleCard
        key={article.id}
        locale={locale}
        slug={article.slug}
        title={content.title}
        intro={content.intro}
        categoryName={categoryName}
        categorySlug={category.slug}
        createdAt={article.createdAt}
        coverImage={article.showImages ? coverImage : undefined}
        showImage={article.showImages}
      />
    );
    if ((i + 1) % 4 === 0) {
      items.push(
        <div key={`ad-${i}`} className="sm:col-span-2 lg:col-span-3">
          <AdSlot locale={locale} variant="banner" />
        </div>
      );
    }
  });

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{items}</div>
  );
}
