import Link from "next/link";
import { t, type Locale } from "@/lib/i18n";
import ArticleImage from "./ArticleImage";

export default function ArticleCard({
  locale,
  slug,
  title,
  intro,
  categoryName,
  categorySlug,
  createdAt,
  coverImage,
  showImage = true,
}: {
  locale: Locale;
  slug: string;
  title: string;
  intro: string;
  categoryName: string;
  categorySlug: string;
  createdAt: Date;
  coverImage?: string;
  showImage?: boolean;
}) {
  return (
    <article className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col">
      {showImage && (
        <Link href={`/${locale}/article/${slug}`}>
          <ArticleImage src={coverImage} alt={title} aspect="aspect-[16/10]" />
        </Link>
      )}
      <div className="p-5 flex flex-col gap-2 flex-1">
        <Link
          href={`/${locale}/category/${categorySlug}`}
          className="text-xs font-semibold uppercase tracking-wide text-indigo-600 w-fit"
        >
          {categoryName}
        </Link>
        <Link href={`/${locale}/article/${slug}`}>
          <h2 className="text-lg font-bold text-slate-900 hover:text-indigo-700 leading-snug">
            {title}
          </h2>
        </Link>
        <p className="text-sm text-slate-600 line-clamp-3 flex-1">{intro}</p>
        <div className="flex items-center justify-between pt-2 text-xs text-slate-400">
          <span>
            {t(locale, "published_on")} {createdAt.toLocaleDateString(locale)}
          </span>
          <Link
            href={`/${locale}/article/${slug}`}
            className="text-indigo-600 font-medium hover:underline"
          >
            {t(locale, "read_more")} &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
}
