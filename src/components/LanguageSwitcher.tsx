"use client";

import { usePathname, useRouter } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n";

const labels: Record<Locale, string> = {
  hy: "ՀԱՅ",
  ru: "РУС",
  en: "ENG",
};

export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const router = useRouter();

  function switchTo(next: Locale) {
    const rest = pathname.replace(/^\/(hy|ru|en)/, "") || "/";
    // eslint-disable-next-line react-hooks/immutability
    document.cookie = `NEXT_LOCALE=${next};path=/;max-age=31536000`;
    router.push(`/${next}${rest === "/" ? "" : rest}`);
  }

  return (
    <div className="flex items-center gap-1 text-sm">
      {locales.map((l) => (
        <button
          key={l}
          onClick={() => switchTo(l)}
          className={`px-2 py-1 rounded-md font-medium transition-colors ${
            l === locale
              ? "bg-indigo-600 text-white"
              : "text-slate-600 hover:bg-slate-200"
          }`}
        >
          {labels[l]}
        </button>
      ))}
    </div>
  );
}
