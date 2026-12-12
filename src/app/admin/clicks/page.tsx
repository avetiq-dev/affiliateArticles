import Link from "next/link";
import { CLICK_RANGES, getAdClickReport, type ClickRange } from "@/lib/adClicks";
import { formatYerevanDateTime } from "@/lib/time";
import { ClicksBarChart } from "@/components/admin/Charts";

export const dynamic = "force-dynamic";

const PLACEMENT_LABELS: Record<string, string> = {
  in_content: "In content",
  top_anchor: "Top anchor",
  bottom_anchor: "Bottom anchor",
  left_sidebar: "Left sidebar",
  right_sidebar: "Right sidebar",
  full_page: "Full page",
  rewarded: "Rewarded",
};

const placementLabel = (p: string) => PLACEMENT_LABELS[p] ?? p;

function StatCard({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5">
      <p className="text-[11px] sm:text-xs uppercase font-semibold text-slate-400">{label}</p>
      <p className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">{value}</p>
    </div>
  );
}

function Breakdown({
  title,
  rows,
  format = (s) => s,
}: {
  title: string;
  rows: { name: string; count: number }[];
  format?: (s: string) => string;
}) {
  const max = rows[0]?.count ?? 0;
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5">
      <h2 className="font-semibold text-slate-800 mb-3">{title}</h2>
      {rows.length === 0 ? (
        <p className="text-sm text-slate-400">No data yet</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {rows.slice(0, 8).map((r) => (
            <li key={r.name} className="text-sm">
              <div className="flex justify-between gap-3">
                <span className="truncate text-slate-700">{format(r.name)}</span>
                <span className="font-semibold tabular-nums text-slate-900">{r.count}</span>
              </div>
              <div className="mt-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-indigo-500"
                  style={{ width: `${max ? (r.count / max) * 100 : 0}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Thumb({ src }: { src: string | null }) {
  return (
    <div className="h-10 w-16 shrink-0 rounded-md overflow-hidden bg-slate-100 border border-slate-200 flex items-center justify-center">
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" className="max-h-full max-w-full object-contain" />
      ) : (
        <span className="text-[10px] text-slate-400">deleted</span>
      )}
    </div>
  );
}

function hostOf(url: string | null) {
  if (!url) return "—";
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
}

export default async function AdClicksPage({
  searchParams,
}: {
  searchParams: Promise<{ range?: string }>;
}) {
  const { range: rawRange } = await searchParams;
  const range: ClickRange = CLICK_RANGES.some((r) => r.value === rawRange)
    ? (rawRange as ClickRange)
    : "30";
  const report = await getAdClickReport(range);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h1 className="text-2xl font-bold text-slate-900">Ad clicks</h1>
        <div className="flex rounded-lg bg-white border border-slate-200 p-1 text-sm w-full sm:w-auto">
          {CLICK_RANGES.map((r) => (
            <Link
              key={r.value}
              href={`/admin/clicks?range=${r.value}`}
              className={`flex-1 sm:flex-none text-center px-3 py-1.5 rounded-md whitespace-nowrap ${
                r.value === range ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {r.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
        <StatCard label="Total clicks" value={report.totalClicks} />
        <StatCard label="Unique clickers" value={report.uniqueVisitors} />
        <StatCard label="Ads clicked" value={report.adsClicked} />
        <StatCard label="From FB/IG app" value={report.inAppClicks} />
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5">
        <h2 className="font-semibold text-slate-800 mb-2">
          Clicks per day (last {report.chartDays} days)
        </h2>
        <ClicksBarChart data={report.clicksByDay} />
      </div>

      <div className="bg-white rounded-xl border border-slate-200">
        <h2 className="font-semibold text-slate-800 p-4 sm:p-5 pb-3 sm:pb-3">Clicks by ad</h2>
        {report.byAd.length === 0 ? (
          <p className="text-sm text-slate-400 px-4 sm:px-5 pb-5">No ad clicks in this period</p>
        ) : (
          <>
            {/* Mobile: cards */}
            <ul className="md:hidden divide-y divide-slate-100">
              {report.byAd.map((a) => (
                <li key={a.adId} className="flex items-center gap-3 px-4 py-3">
                  <Thumb src={a.imageUrl} />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-slate-800 truncate">
                      {hostOf(a.partnerUrl)}
                    </p>
                    <p className="text-xs text-slate-500">
                      {placementLabel(a.placement)}
                      {a.deleted ? " · deleted" : a.active ? "" : " · inactive"}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      Last: {formatYerevanDateTime(a.lastClick)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-slate-900 tabular-nums">{a.clicks}</p>
                    <p className="text-[11px] text-slate-400">{a.uniqueVisitors} unique</p>
                  </div>
                </li>
              ))}
            </ul>
            {/* Desktop: table */}
            <div className="hidden md:block overflow-x-auto px-5 pb-5">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-slate-400 border-b border-slate-200">
                    <th className="py-2 pr-4">Ad</th>
                    <th className="py-2 pr-4">Placement</th>
                    <th className="py-2 pr-4">Status</th>
                    <th className="py-2 pr-4 text-right">Clicks</th>
                    <th className="py-2 pr-4 text-right">Unique</th>
                    <th className="py-2 pr-4">Last click (GMT+4)</th>
                  </tr>
                </thead>
                <tbody>
                  {report.byAd.map((a) => (
                    <tr key={a.adId} className="border-b border-slate-100">
                      <td className="py-2 pr-4">
                        <div className="flex items-center gap-3">
                          <Thumb src={a.imageUrl} />
                          <span className="max-w-[240px] truncate text-slate-700" title={a.partnerUrl ?? ""}>
                            {hostOf(a.partnerUrl)}
                          </span>
                        </div>
                      </td>
                      <td className="py-2 pr-4">{placementLabel(a.placement)}</td>
                      <td className="py-2 pr-4">
                        <span
                          className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                            a.deleted
                              ? "bg-red-50 text-red-600"
                              : a.active
                                ? "bg-emerald-100 text-emerald-700"
                                : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          {a.deleted ? "Deleted" : a.active ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td className="py-2 pr-4 text-right font-semibold tabular-nums">{a.clicks}</td>
                      <td className="py-2 pr-4 text-right tabular-nums">{a.uniqueVisitors}</td>
                      <td className="py-2 pr-4 whitespace-nowrap">{formatYerevanDateTime(a.lastClick)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <Breakdown title="By placement" rows={report.byPlacement} format={placementLabel} />
        <Breakdown title="By country" rows={report.byCountry} />
        <Breakdown title="By device" rows={report.byDevice} />
        <Breakdown title="Top pages clicked from" rows={report.bySource} />
      </div>

      <div className="bg-white rounded-xl border border-slate-200">
        <h2 className="font-semibold text-slate-800 p-4 sm:p-5 pb-3 sm:pb-3">Recent clicks</h2>
        {report.recent.length === 0 ? (
          <p className="text-sm text-slate-400 px-4 sm:px-5 pb-5">No ad clicks in this period</p>
        ) : (
          <>
            <ul className="md:hidden divide-y divide-slate-100">
              {report.recent.map((c) => (
                <li key={c.id} className="flex items-start gap-3 px-4 py-3 text-sm">
                  <Thumb src={c.imageUrl} />
                  <div className="min-w-0 flex-1">
                    <p className="text-slate-800">
                      {c.country} · {c.deviceType} · {c.browser}
                      {c.inApp ? " · in-app" : ""}
                    </p>
                    <p className="text-xs text-slate-500 truncate">
                      {placementLabel(c.placement ?? "")} · {c.sourcePath ?? "—"}
                    </p>
                    <p className="text-[11px] text-slate-400">{formatYerevanDateTime(c.createdAt)}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="hidden md:block overflow-x-auto px-5 pb-5">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-slate-400 border-b border-slate-200">
                    <th className="py-2 pr-4">Time (GMT+4)</th>
                    <th className="py-2 pr-4">Ad</th>
                    <th className="py-2 pr-4">Placement</th>
                    <th className="py-2 pr-4">From page</th>
                    <th className="py-2 pr-4">Country</th>
                    <th className="py-2 pr-4">Device</th>
                    <th className="py-2 pr-4">Browser</th>
                    <th className="py-2 pr-4">IP</th>
                  </tr>
                </thead>
                <tbody>
                  {report.recent.map((c) => (
                    <tr key={c.id} className="border-b border-slate-100">
                      <td className="py-2 pr-4 whitespace-nowrap">{formatYerevanDateTime(c.createdAt)}</td>
                      <td className="py-2 pr-4"><Thumb src={c.imageUrl} /></td>
                      <td className="py-2 pr-4 whitespace-nowrap">{placementLabel(c.placement ?? "")}</td>
                      <td className="py-2 pr-4 max-w-[200px] truncate">{c.sourcePath ?? "—"}</td>
                      <td className="py-2 pr-4">{c.country}</td>
                      <td className="py-2 pr-4">{c.deviceType}</td>
                      <td className="py-2 pr-4 whitespace-nowrap">
                        {c.browser}
                        {c.inApp ? " (in-app)" : ""}
                      </td>
                      <td className="py-2 pr-4 font-mono text-xs">{c.ip}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
