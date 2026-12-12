"use client";

import { useEffect, useState } from "react";

type Category = {
  id: string;
  slug: string;
  translations: string;
};

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [slug, setSlug] = useState("");
  const [nameHy, setNameHy] = useState("");
  const [nameRu, setNameRu] = useState("");
  const [nameEn, setNameEn] = useState("");
  const [error, setError] = useState("");

  async function load() {
    const res = await fetch("/api/admin/categories");
    const data = await res.json();
    setCategories(data);
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/admin/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug,
        translations: { hy: { name: nameHy }, ru: { name: nameRu }, en: { name: nameEn } },
      }),
    });
    if (res.ok) {
      setSlug("");
      setNameHy("");
      setNameRu("");
      setNameEn("");
      load();
    } else {
      const data = await res.json();
      setError(data.error || "Failed to create category");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this category?")) return;
    const res = await fetch(`/api/admin/categories/${id}`, { method: "DELETE" });
    if (res.ok) {
      load();
    } else {
      const data = await res.json();
      alert(data.error || "Failed to delete");
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold text-slate-900">Categories</h1>

      <form
        onSubmit={handleCreate}
        className="bg-white rounded-xl border border-slate-200 p-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3 items-end"
      >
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
          <label className="text-xs font-medium text-slate-600">Name (HY)</label>
          <input
            className="border border-slate-300 rounded-md px-2 py-1.5 text-sm"
            value={nameHy}
            onChange={(e) => setNameHy(e.target.value)}
            required
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-slate-600">Name (RU)</label>
          <input
            className="border border-slate-300 rounded-md px-2 py-1.5 text-sm"
            value={nameRu}
            onChange={(e) => setNameRu(e.target.value)}
            required
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-slate-600">Name (EN)</label>
          <input
            className="border border-slate-300 rounded-md px-2 py-1.5 text-sm"
            value={nameEn}
            onChange={(e) => setNameEn(e.target.value)}
            required
          />
        </div>
        <button
          type="submit"
          className="bg-indigo-600 text-white rounded-md py-2 text-sm font-semibold hover:bg-indigo-700"
        >
          Add category
        </button>
      </form>
      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100">
        {categories.map((c) => {
          const t = JSON.parse(c.translations);
          return (
            <div key={c.id} className="flex items-center justify-between gap-3 p-4">
              <div className="min-w-0">
                <p className="font-semibold text-slate-800">{t.hy?.name}</p>
                <p className="text-xs text-slate-500 break-all">
                  /{c.slug} · {t.ru?.name} · {t.en?.name}
                </p>
              </div>
              <button
                onClick={() => handleDelete(c.id)}
                className="shrink-0 text-sm text-red-600 hover:underline"
              >
                Delete
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
