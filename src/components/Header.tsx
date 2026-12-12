import Link from "next/link";
import { asc } from "drizzle-orm";
import { db } from "@/lib/db";
import { categories } from "@/lib/schema";
import { t, type Locale } from "@/lib/i18n";
import { parseCategoryTranslations } from "@/lib/content";
import LanguageSwitcher from "./LanguageSwitcher";
import MobileNav from "./MobileNav";
import HeaderShell from "./HeaderShell";

export default async function Header({
  locale,
  topOffsetPx = 0,
}: {
  locale: Locale;
  topOffsetPx?: number;
}) {
  const categoryRows = await db.select().from(categories).orderBy(asc(categories.createdAt));
  const navCategories = categoryRows.map((c) => ({
    slug: c.slug,
    name: parseCategoryTranslations(c.translations)[locale].name,
  }));

  return (
    <HeaderShell initialOffsetPx={topOffsetPx}>
      <div className="h-[3px] bg-gradient-to-r from-indigo-600 via-violet-500 to-indigo-600" />
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16 gap-4">
          <Link href={`/${locale}`} className="flex items-center gap-2.5 shrink-0">
            <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 text-white font-extrabold text-base shadow-sm">
              {t(locale, "siteName").charAt(0)}
            </span>
            <span className="text-lg font-extrabold tracking-tight text-slate-900">
              {t(locale, "siteName")}
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1 text-sm font-semibold text-slate-600">
            <Link
              href={`/${locale}`}
              className="px-3 py-2 rounded-md hover:text-indigo-700 hover:bg-indigo-50 transition-colors"
            >
              {t(locale, "nav_home")}
            </Link>
            {navCategories.map((c) => (
              <Link
                key={c.slug}
                href={`/${locale}/category/${c.slug}`}
                className="px-3 py-2 rounded-md hover:text-indigo-700 hover:bg-indigo-50 transition-colors"
              >
                {c.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <LanguageSwitcher locale={locale} />
            <div className="h-5 w-px bg-slate-200 hidden md:block" />
            <MobileNav locale={locale} categories={navCategories} />
          </div>
        </div>
      </div>
    </HeaderShell>
  );
}
