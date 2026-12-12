"use client";

import { useEffect, useMemo, useState } from "react";

type Ad = {
  id: string;
  imageUrl: string;
  partnerUrl: string;
  placement: string;
  aspectRatio: string;
  active: boolean;
};

type PlacementOption = {
  value: string;
  label: string;
  hint: string;
  dbPlacement: string;
  ratio: string;
  ratioLabel: string;
  sizeHint: string;
};

const PLACEMENTS: PlacementOption[] = [
  {
    value: "in_content",
    label: "In content",
    hint: "Shown inside article/home/category pages, and between paragraphs",
    dbPlacement: "in_content",
    ratio: "banner_wide",
    ratioLabel: "768:192",
    sizeHint: "768×192 px",
  },
  {
    value: "top_anchor",
    label: "Top anchor",
    hint: "Sticky bar fixed to the top of every page",
    dbPlacement: "top_anchor",
    ratio: "banner_thin",
    ratioLabel: "768:112",
    sizeHint: "768×112 px",
  },
  {
    value: "bottom_anchor",
    label: "Bottom anchor",
    hint: "Sticky bar fixed to the bottom of every page",
    dbPlacement: "bottom_anchor",
    ratio: "banner_wide",
    ratioLabel: "768:192",
    sizeHint: "768×192 px",
  },
  {
    value: "left_sidebar",
    label: "Left sidebar",
    hint: "Fixed beside content, desktop/tablet only",
    dbPlacement: "left_sidebar",
    ratio: "portrait",
    ratioLabel: "9:16",
    sizeHint: "e.g. 1080×1920 px",
  },
  {
    value: "right_sidebar",
    label: "Right sidebar",
    hint: "Fixed beside content, desktop/tablet only",
    dbPlacement: "right_sidebar",
    ratio: "portrait",
    ratioLabel: "9:16",
    sizeHint: "e.g. 1080×1920 px",
  },
  {
    value: "full_page",
    label: "Full page",
    hint: "Full-screen overlay, shown once per visitor session",
    dbPlacement: "full_page",
    ratio: "portrait",
    ratioLabel: "9:16",
    sizeHint: "e.g. 1080×1920 px",
  },
  {
    value: "rewarded",
    label: "Rewarded",
    hint: "Full-screen overlay, close button delayed ~5s, once per session",
    dbPlacement: "rewarded",
    ratio: "portrait",
    ratioLabel: "9:16",
    sizeHint: "e.g. 1080×1920 px",
  },
];

function findOption(ad: Ad): PlacementOption | undefined {
  return PLACEMENTS.find((p) => p.dbPlacement === ad.placement && p.ratio === ad.aspectRatio);
}

export default function AdminAdsPage() {
  const [ads, setAds] = useState<Ad[]>([]);
  const [imageUrl, setImageUrl] = useState("");
  const [partnerUrl, setPartnerUrl] = useState("");
  const [placementValue, setPlacementValue] = useState(PLACEMENTS[0].value);
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);

  const selected = useMemo(
    () => PLACEMENTS.find((p) => p.value === placementValue)!,
    [placementValue]
  );

  async function load() {
    const res = await fetch("/api/admin/ads");
    const data = await res.json();
    setAds(data);
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/admin/ads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        imageUrl,
        partnerUrl,
        placement: selected.dbPlacement,
        aspectRatio: selected.ratio,
        active: true,
      }),
    });
    if (res.ok) {
      setImageUrl("");
      setPartnerUrl("");
      load();
    } else {
      const data = await res.json();
      setError(data.error || "Failed to create ad");
    }
  }

  async function handleFileSelected(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setError("");
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (res.ok) {
        setImageUrl(data.url);
      } else {
        setError(data.error || "Failed to upload image");
      }
    } finally {
      setUploading(false);
    }
  }

  async function handleToggleActive(ad: Ad) {
    const res = await fetch(`/api/admin/ads/${ad.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...ad, active: !ad.active }),
    });
    if (res.ok) load();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this ad?")) return;
    const res = await fetch(`/api/admin/ads/${id}`, { method: "DELETE" });
    if (res.ok) {
      load();
    } else {
      const data = await res.json();
      alert(data.error || "Failed to delete");
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold text-slate-900">Ads</h1>
      <p className="text-sm text-slate-500">
        Pick a placement, upload a matching image, set the partner link, and activate it. The
        aspect ratio is set automatically based on the placement. Active ads are shown randomly
        in matching slots across the site and link out to the partner URL.
      </p>

      <form
        onSubmit={handleCreate}
        className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 flex flex-col gap-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-slate-600">Placement</label>
            <select
              className="border border-slate-300 rounded-md px-2 py-1.5 text-sm"
              value={placementValue}
              onChange={(e) => setPlacementValue(e.target.value)}
            >
              {PLACEMENTS.map((p) => (
                <option key={p.value} value={p.value}>
                  {p.label}
                </option>
              ))}
            </select>
            <p className="text-[11px] text-slate-400">{selected.hint}</p>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-slate-600">Partner URL</label>
            <input
              className="border border-slate-300 rounded-md px-2 py-1.5 text-sm"
              value={partnerUrl}
              onChange={(e) => setPartnerUrl(e.target.value)}
              placeholder="https://partner-site.com"
              required
            />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="text-xs font-medium text-slate-600">Image</label>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-700 bg-indigo-50 rounded-full px-2.5 py-0.5">
              Required size: {selected.ratioLabel} &middot; {selected.sizeHint}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <input
              className="min-w-0 flex-1 border border-slate-300 rounded-md px-2 py-1.5 text-sm"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://... or upload a file"
              required
            />
            <label className="shrink-0 text-xs font-semibold text-indigo-600 border border-indigo-200 rounded-md px-3 py-1.5 cursor-pointer hover:bg-indigo-50">
              {uploading ? "Uploading..." : "Upload"}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                className="hidden"
                onChange={handleFileSelected}
                disabled={uploading}
              />
            </label>
          </div>
          {imageUrl && (
            <div className="mt-1 h-20 w-fit rounded-md overflow-hidden border border-slate-200 bg-slate-50">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imageUrl} alt="" className="h-full w-auto object-contain" />
            </div>
          )}
        </div>

        <button
          type="submit"
          className="bg-indigo-600 text-white rounded-md py-2 text-sm font-semibold hover:bg-indigo-700"
        >
          Add ad
        </button>
      </form>
      {error && <p className="text-sm text-red-600">{error}</p>}

      {PLACEMENTS.map((p) => {
        const group = ads.filter((a) => a.placement === p.dbPlacement && a.aspectRatio === p.ratio);
        if (group.length === 0) return null;
        return (
          <div key={p.value} className="flex flex-col gap-3">
            <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">
              {p.label} <span className="text-slate-400 normal-case">({p.ratioLabel})</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {group.map((ad) => (
                <div
                  key={ad.id}
                  className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col gap-3"
                >
                  <div className="w-full h-32 rounded-md overflow-hidden bg-slate-100 flex items-center justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={ad.imageUrl}
                      alt=""
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <div className="text-xs text-slate-500 break-all">{ad.partnerUrl}</div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      {findOption(ad)?.ratioLabel || ad.aspectRatio}
                    </span>
                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                        ad.active ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {ad.active ? "Active" : "Inactive"}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleToggleActive(ad)}
                      className="text-sm text-indigo-600 hover:underline"
                    >
                      {ad.active ? "Deactivate" : "Activate"}
                    </button>
                    <button
                      onClick={() => handleDelete(ad.id)}
                      className="text-sm text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
