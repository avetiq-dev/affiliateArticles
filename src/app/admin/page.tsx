import { getDashboardStats } from "@/lib/stats";
import { formatYerevanDateTime } from "@/lib/time";
import { VisitsLineChart, CountryBarChart, BrowserPieChart } from "@/components/admin/Charts";

function StatCard({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <p className="text-xs uppercase font-semibold text-slate-400">{label}</p>
      <p className="text-3xl font-bold text-slate-900 mt-1">{value}</p>
    </div>
  );
}

export default async function AdminDashboardPage() {
  const stats = await getDashboardStats();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold text-slate-900">Traffic Dashboard</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Total visits" value={stats.totalVisits} />
        <StatCard label="Unique visitors" value={stats.uniqueVisitors} />
        <StatCard label="Countries" value={stats.byCountry.length} />
        <StatCard label="Browsers" value={stats.byBrowser.length} />
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <h2 className="font-semibold text-slate-800 mb-2">Visits (last 14 days)</h2>
        <VisitsLineChart data={stats.visitsByDay} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h2 className="font-semibold text-slate-800 mb-2">Visits by country</h2>
          <CountryBarChart data={stats.byCountry} />
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h2 className="font-semibold text-slate-800 mb-2">Visits by browser</h2>
          <BrowserPieChart data={stats.byBrowser} />
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5 overflow-x-auto">
        <h2 className="font-semibold text-slate-800 mb-3">Recent visits</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-400 border-b border-slate-200">
              <th className="py-2 pr-4">Time (GMT+4)</th>
              <th className="py-2 pr-4">IP</th>
              <th className="py-2 pr-4">Country</th>
              <th className="py-2 pr-4">Browser</th>
              <th className="py-2 pr-4">OS</th>
              <th className="py-2 pr-4">Device</th>
              <th className="py-2 pr-4">Path</th>
            </tr>
          </thead>
          <tbody>
            {stats.recentVisits.map((v) => (
              <tr key={v.id} className="border-b border-slate-100">
                <td className="py-2 pr-4 whitespace-nowrap">{formatYerevanDateTime(v.createdAt)}</td>
                <td className="py-2 pr-4 font-mono text-xs">{v.ip}</td>
                <td className="py-2 pr-4">{v.country}</td>
                <td className="py-2 pr-4">{v.browser}</td>
                <td className="py-2 pr-4">{v.os}</td>
                <td className="py-2 pr-4">{v.deviceType}</td>
                <td className="py-2 pr-4 max-w-[200px] truncate">{v.path}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
