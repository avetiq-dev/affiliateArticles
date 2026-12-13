"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { emptyArticleImages, emptyArticleContent, type ArticleContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import ArticleImage from "@/components/ArticleImage";

type Category = { id: string; slug: string; translations: string };

const locales: Locale[] = ["hy", "ru", "en"];
const localeLabels: Record<Locale, string> = { hy: "Հայերեն", ru: "Русский", en: "English" };

export default function ArticleForm({
  articleId,
  initialSlug = "",
  initialCategoryId = "",
  initialContent,
  initialPublished = true,
  initialShowImages = false,
}: {
  articleId?: string;
  initialSlug?: string;
  initialCategoryId?: string;
  initialContent?: ArticleContent;
  initialPublished?: boolean;
  initialShowImages?: boolean;
}) {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [slug, setSlug] = useState(initialSlug);
  const [categoryId, setCategoryId] = useState(initialCategoryId);
  const [published, setPublished] = useState(initialPublished);
  const [showImages, setShowImages] = useState(initialShowImages);
  const [content, setContent] = useState<ArticleContent>(initialContent ?? emptyArticleContent());
  const [activeLocale, setActiveLocale] = useState<Locale>("hy");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/admin/categories")
      .then((r) => r.json())
      .then((data) => {
        setCategories(data);
        if (!categoryId && data.length > 0) setCategoryId(data[0].id);
      });
    // Only run once on mount; categoryId is intentionally excluded to avoid a loop.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function updateField(locale: Locale, field: "title" | "subtitle" | "intro", value: string) {
    setContent((prev) => ({ ...prev, [locale]: { ...prev[locale], [field]: value } }));
  }

  function updateSection(locale: Locale, index: number, field: "subtitle" | "text", value: string) {
    setContent((prev) => {
      const sections = [...prev[locale].sections];
      sections[index] = { ...sections[index], [field]: value };
      return { ...prev, [locale]: { ...prev[locale], sections } };
    });
  }

  function updateCoverImage(value: string) {
    setContent((prev) => ({
      ...prev,
      images: { ...(prev.images ?? emptyArticleImages()), cover: value },
    }));
  }

  function updateSectionImage(index: number, value: string) {
    setContent((prev) => {
      const images = prev.images ?? emptyArticleImages();
      const sections = [...images.sections];
      sections[index] = value;
      return { ...prev, images: { ...images, sections } };
    });
  }

  function updateItem(locale: Locale, index: number, field: "name" | "description", value: string) {
    setContent((prev) => {
      const items = [...(prev[locale].items ?? [])];
      items[index] = { ...items[index], [field]: value };
      return { ...prev, [locale]: { ...prev[locale], items } };
    });
  }

  function updateItemImage(index: number, value: string) {
    setContent((prev) => {
      const images = prev.images ?? emptyArticleImages();
      const items = [...(images.items ?? [])];
      items[index] = value;
      return { ...prev, images: { ...images, items } };
    });
  }

  function addItem() {
    setContent((prev) => {
      const next = { ...prev };
      for (const l of locales) {
        next[l] = { ...next[l], items: [...(next[l].items ?? []), { name: "", description: "" }] };
      }
      const images = prev.images ?? emptyArticleImages();
      next.images = { ...images, items: [...(images.items ?? []), ""] };
      return next;
    });
  }

  function removeItem(index: number) {
    setContent((prev) => {
      const next = { ...prev };
      for (const l of locales) {
        next[l] = { ...next[l], items: (next[l].items ?? []).filter((_, i) => i !== index) };
      }
      const images = prev.images ?? emptyArticleImages();
      next.images = { ...images, items: (images.items ?? []).filter((_, i) => i !== index) };
      return next;
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSaving(true);
    const payload = { slug, categoryId, content, published, showImages };
    const res = await fetch(articleId ? `/api/admin/articles/${articleId}` : "/api/admin/articles", {
      method: articleId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setSaving(false);
    if (res.ok) {
      router.push("/admin/articles");
      router.refresh();
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Failed to save article");
    }
  }

  const current = content[activeLocale];

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-slate-600">Slug</label>
          <input
            className="border border-slate-300 rounded-md px-2 py-1.5 text-sm"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            required
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-slate-600">Category</label>
          <select
            className="border border-slate-300 rounded-md px-2 py-1.5 text-sm"
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            required
          >
            {categories.map((c) => {
              const t = JSON.parse(c.translations);
              return (
                <option key={c.id} value={c.id}>
                  {t.hy?.name || c.slug}
                </option>
              );
            })}
          </select>
        </div>
        <div className="flex items-end gap-2">
          <input
            id="published"
            type="checkbox"
            checked={published}
            onChange={(e) => setPublished(e.target.checked)}
          />
          <label htmlFor="published" className="text-sm text-slate-700">
            Published
          </label>
        </div>
        <div className="flex items-end gap-2">
          <input
            id="showImages"
            type="checkbox"
            checked={showImages}
            onChange={(e) => setShowImages(e.target.checked)}
          />
          <label htmlFor="showImages" className="text-sm text-slate-700">
            Show images
          </label>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-4 items-start">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-slate-600">Cover image URL</label>
          <input
            className="border border-slate-300 rounded-md px-2 py-1.5 text-sm"
            placeholder="https://..."
            value={content.images?.cover ?? ""}
            onChange={(e) => updateCoverImage(e.target.value)}
          />
          <p className="text-xs text-slate-400 mt-1">
            Shown on the article card and at the top of the article. Shared across all languages.
          </p>
        </div>
        <ArticleImage src={content.images?.cover} alt="Cover preview" aspect="aspect-[16/10]" />
      </div>

      <div className="flex flex-wrap gap-2">
        {locales.map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => setActiveLocale(l)}
            className={`px-3 py-1.5 rounded-md text-sm font-medium ${
              activeLocale === l ? "bg-indigo-600 text-white" : "bg-white border border-slate-300 text-slate-700"
            }`}
          >
            {localeLabels[l]}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-slate-600">Title</label>
          <input
            className="border border-slate-300 rounded-md px-2 py-1.5 text-sm"
            value={current.title}
            onChange={(e) => updateField(activeLocale, "title", e.target.value)}
            required
          />
        </div>
        <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
          Subtitle (optional)
          <input
            className="border border-slate-300 rounded-md px-2 py-1.5 text-sm"
            value={current.subtitle ?? ""}
            onChange={(event) => updateField(activeLocale, "subtitle", event.target.value)}
          />
        </label>
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-slate-600">Intro text</label>
          <textarea
            className="border border-slate-300 rounded-md px-2 py-1.5 text-sm min-h-20"
            value={current.intro}
            onChange={(e) => updateField(activeLocale, "intro", e.target.value)}
            required
          />
        </div>

        {current.sections.map((section, i) => (
          <div key={i} className="border-t border-slate-100 pt-4 flex flex-col gap-2">
            <p className="text-xs font-semibold text-slate-400">Section {i + 1}</p>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-slate-600">Subtitle</label>
              <input
                className="border border-slate-300 rounded-md px-2 py-1.5 text-sm"
                value={section.subtitle}
                onChange={(e) => updateSection(activeLocale, i, "subtitle", e.target.value)}
                required
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-slate-600">Text</label>
              <textarea
                className="border border-slate-300 rounded-md px-2 py-1.5 text-sm min-h-24"
                value={section.text}
                onChange={(e) => updateSection(activeLocale, i, "text", e.target.value)}
                required
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-3 items-start">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-slate-600">
                  Section {i + 1} image URL (shared across languages)
                </label>
                <input
                  className="border border-slate-300 rounded-md px-2 py-1.5 text-sm"
                  placeholder="https://..."
                  value={content.images?.sections?.[i] ?? ""}
                  onChange={(e) => updateSectionImage(i, e.target.value)}
                />
              </div>
              <ArticleImage src={content.images?.sections?.[i]} alt={`Section ${i + 1} preview`} />
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-slate-700">Gift items ({(current.items ?? []).length})</p>
          <button
            type="button"
            onClick={addItem}
            className="bg-indigo-600 text-white rounded-md px-3 py-1 text-xs font-semibold hover:bg-indigo-700"
          >
            Add item
          </button>
        </div>

        {(current.items ?? []).map((item, i) => (
          <div key={i} className="border-t border-slate-100 pt-4 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-slate-400">Item {i + 1}</p>
              <button
                type="button"
                onClick={() => removeItem(i)}
                className="text-xs font-medium text-red-600 hover:underline"
              >
                Remove
              </button>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-slate-600">Name</label>
              <input
                className="border border-slate-300 rounded-md px-2 py-1.5 text-sm"
                value={item.name}
                onChange={(e) => updateItem(activeLocale, i, "name", e.target.value)}
                required
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-slate-600">Description</label>
              <textarea
                className="border border-slate-300 rounded-md px-2 py-1.5 text-sm min-h-16"
                value={item.description}
                onChange={(e) => updateItem(activeLocale, i, "description", e.target.value)}
                required
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-3 items-start">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-slate-600">
                  Item {i + 1} image URL (shared across languages)
                </label>
                <input
                  className="border border-slate-300 rounded-md px-2 py-1.5 text-sm"
                  placeholder="https://..."
                  value={content.images?.items?.[i] ?? ""}
                  onChange={(e) => updateItemImage(i, e.target.value)}
                />
              </div>
              <ArticleImage
                src={content.images?.items?.[i]}
                alt={`Item ${i + 1} preview`}
                aspect="aspect-[4/3]"
              />
            </div>
          </div>
        ))}
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div>
        <button
          type="submit"
          disabled={saving}
          className="w-full sm:w-auto bg-indigo-600 text-white rounded-md px-5 py-2.5 sm:py-2 text-sm font-semibold hover:bg-indigo-700 disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save article"}
        </button>
      </div>
    </form>
  );
}
