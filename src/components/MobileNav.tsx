"use client";

import { useState } from "react";
import Link from "next/link";
import { t, type Locale } from "@/lib/i18n";

export default function MobileNav({
  locale,
  categories,
}: {
  locale: Locale;
  categories: { slug: string; name: string }[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        aria-label="Menu"
        onClick={() => setOpen((v) => !v)}
        className="p-2 rounded-md text-slate-700 hover:bg-slate-100"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
        </svg>
      </button>

      {open && (
        <div className="absolute left-0 right-0 top-16 bg-white border-b border-slate-200 shadow-md">
          <nav className="flex flex-col p-4 gap-3 text-sm font-medium text-slate-700">
            <Link href={`/${locale}`} onClick={() => setOpen(false)}>
              {t(locale, "nav_home")}
            </Link>
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/${locale}/category/${c.slug}`}
                onClick={() => setOpen(false)}
              >
                {c.name}
              </Link>
            ))}
            <Link href={`/${locale}/privacy`} onClick={() => setOpen(false)}>
              {t(locale, "nav_privacy")}
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}
