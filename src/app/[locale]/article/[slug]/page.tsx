import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { articles, categories } from "@/lib/schema";
import { isLocale, t, type Locale } from "@/lib/i18n";
import { parseArticleContent, parseCategoryTranslations } from "@/lib/content";
import AdSlot from "@/components/AdSlot";
import ArticleImage from "@/components/ArticleImage";

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;

  const [row] = await db
    .select({ article: articles, category: categories })
    .from(articles)
    .innerJoin(categories, eq(articles.categoryId, categories.id))
    .where(eq(articles.slug, slug))
    .limit(1);
  if (!row || !row.article.published) notFound();

  const article = row.article;
  const category = row.category;
  const fullContent = parseArticleContent(article.content);
  const content = fullContent[locale];
  const images = fullContent.images;
  const categoryName = parseCategoryTranslations(category.translations)[locale].name;

  return (
    <article className="max-w-3xl mx-auto">
      <Link
        href={`/${locale}/category/${category.slug}`}
        className="text-xs font-semibold uppercase tracking-wide text-indigo-600"
      >
        {categoryName}
      </Link>
      <h1 className="text-3xl font-extrabold text-slate-900 mt-2 mb-3 leading-tight">
        {content.title}
      </h1>
      {content.subtitle && (
        <p className="text-lg text-slate-600 mb-3">{content.subtitle}</p>
      )}
      <p className="text-sm text-slate-400 mb-6">
        {t(locale, "published_on")} {article.createdAt.toLocaleDateString(locale)}
      </p>

      {article.showImages && (
        <div className="mb-8">
          <ArticleImage src={images?.cover} alt={content.title} />
        </div>
      )}

      <p className="text-lg text-slate-700 leading-relaxed mb-8 whitespace-pre-line">{content.intro}</p>

      <AdSlot locale={locale} variant="banner" />

      <div className="mt-8 flex flex-col gap-8">
        {content.sections.flatMap((section, i) => {
          const sectionImage = images?.sections?.[i];
          const nodes = [
            <section key={i} className="flex flex-col gap-4">
              {article.showImages && sectionImage && (
                <ArticleImage src={sectionImage} alt={section.subtitle} />
              )}
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-2">{section.subtitle}</h2>
                <p className="text-slate-700 leading-relaxed whitespace-pre-line">{section.text}</p>
              </div>
            </section>,
          ];
          if (i === 1) {
            nodes.push(<AdSlot key={`ad-${i}`} locale={locale} variant="inline" />);
          }
          return nodes;
        })}
      </div>

      {content.items && content.items.length > 0 && (
        <div className="mt-10">
          <h2 className="text-xl font-bold text-slate-900 mb-4">{t(locale, "gift_ideas")}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {content.items.flatMap((item, i) => {
              const nodes = [
                <div
                  key={i}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col"
                >
                  {article.showImages && (
                    <ArticleImage src={images?.items?.[i]} alt={item.name} aspect="aspect-[4/3]" />
                  )}
                  <div className="p-4 flex flex-col gap-1">
                    <span className="text-xs font-semibold text-indigo-600">
                      {i + 1}. {item.name}
                    </span>
                    <p className="text-sm text-slate-600">{item.description}</p>
                  </div>
                </div>,
              ];
              if ((i + 1) % 8 === 0) {
                nodes.push(
                  <div key={`item-ad-${i}`} className="sm:col-span-2">
                    <AdSlot locale={locale} variant="banner" />
                  </div>
                );
              }
              return nodes;
            })}
          </div>
        </div>
      )}

      <div className="mt-10">
        <AdSlot locale={locale} variant="square" />
      </div>

      <div className="mt-8">
        <Link href={`/${locale}`} className="text-indigo-600 font-medium hover:underline">
          &larr; {t(locale, "back_home")}
        </Link>
      </div>
    </article>
  );
}
