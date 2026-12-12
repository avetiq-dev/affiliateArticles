"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { parseArticleContent } from "@/lib/content";

type Article = {
  id: string;
  slug: string;
  content: string;
  published: boolean;
  createdAt: string;
  category: { slug: string; translations: string };
};

export default function AdminArticlesPage() {
  const [articles, setArticles] = useState<Article[]>([]);

  async function load() {
    const res = await fetch("/api/admin/articles");
    const data = await res.json();
    setArticles(data);
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, []);

  async function handleDelete(id: string) {
    if (!confirm("Delete this article?")) return;
    const res = await fetch(`/api/admin/articles/${id}`, { method: "DELETE" });
    if (res.ok) load();
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-slate-900">Articles</h1>
        <Link
          href="/admin/articles/new"
          className="bg-indigo-600 text-white rounded-md px-4 py-2 text-sm font-semibold hover:bg-indigo-700"
        >
          + New article
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100">
        {articles.map((a) => {
          const content = parseArticleContent(a.content);
          const categoryTranslations = JSON.parse(a.category.translations);
          return (
            <div key={a.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 p-4">
              <div className="min-w-0">
                <p className="font-semibold text-slate-800 break-words">{content.hy.title}</p>
                <p className="text-xs text-slate-500 break-all">
                  /{a.slug} · {categoryTranslations.hy?.name} ·{" "}
                  {a.published ? (
                    <span className="text-green-600">Published</span>
                  ) : (
                    <span className="text-slate-400">Draft</span>
                  )}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-4">
                <Link href={`/admin/articles/${a.id}`} className="text-sm text-indigo-600 hover:underline">
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(a.id)}
                  className="text-sm text-red-600 hover:underline"
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
