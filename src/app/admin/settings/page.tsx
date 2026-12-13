"use client";

import { useEffect, useState } from "react";

export default function AdminSettingsPage() {
  const [rewardedDelaySeconds, setRewardedDelaySeconds] = useState(5);
  const [rewardedScrollPercent, setRewardedScrollPercent] = useState(50);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    (async () => {
      const res = await fetch("/api/admin/settings");
      const data = await res.json();
      setRewardedDelaySeconds(data.rewardedDelaySeconds);
      setRewardedScrollPercent(data.rewardedScrollPercent);
      setLoading(false);
    })();
  }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSaved(false);
    setSaving(true);
    const res = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rewardedDelaySeconds, rewardedScrollPercent }),
    });
    setSaving(false);
    if (res.ok) {
      setSaved(true);
    } else {
      const data = await res.json();
      setError(data.error || "Failed to save settings");
    }
  }

  if (loading) {
    return <p className="text-sm text-slate-500">Loading…</p>;
  }

  return (
    <div className="flex flex-col gap-6 max-w-xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="text-sm text-slate-500 mt-1">Control when the rewarded ad overlay appears.</p>
      </div>

      <form
        onSubmit={handleSave}
        className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 flex flex-col gap-4"
      >
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-slate-600">
            Delay before showing rewarded ad (seconds)
          </label>
          <input
            type="number"
            min={0}
            className="border border-slate-300 rounded-md px-2 py-1.5 text-sm"
            value={rewardedDelaySeconds}
            onChange={(e) => setRewardedDelaySeconds(Number(e.target.value))}
            required
          />
          <p className="text-[11px] text-slate-400">
            The rewarded overlay won&apos;t appear until at least this many seconds have passed.
          </p>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-slate-600">
            Scroll depth required to show rewarded ad (%)
          </label>
          <input
            type="number"
            min={0}
            max={100}
            className="border border-slate-300 rounded-md px-2 py-1.5 text-sm"
            value={rewardedScrollPercent}
            onChange={(e) => setRewardedScrollPercent(Number(e.target.value))}
            required
          />
          <p className="text-[11px] text-slate-400">
            The rewarded overlay also waits until the visitor has scrolled this far down the page.
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="bg-indigo-600 text-white rounded-md py-2 text-sm font-semibold hover:bg-indigo-700 disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save"}
        </button>
        {saved && <p className="text-sm text-green-600">Saved.</p>}
        {error && <p className="text-sm text-red-600">{error}</p>}
      </form>
    </div>
  );
}
