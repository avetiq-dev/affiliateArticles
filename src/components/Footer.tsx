import Link from "next/link";
import { t, type Locale } from "@/lib/i18n";

export default function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="mt-auto bg-slate-900 text-slate-300">
      <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} {t(locale, "siteName")}. {t(locale, "footer_rights")}
        </p>
        <Link href={`/${locale}/privacy`} className="text-sm hover:text-white underline">
          {t(locale, "footer_privacy")}
        </Link>
      </div>
    </footer>
  );
}
