import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n";
import { privacyContent } from "@/lib/privacy";

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const content = privacyContent[locale];

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">{content.title}</h1>
      <div className="flex flex-col gap-4 text-slate-700 leading-relaxed">
        {content.body.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}
