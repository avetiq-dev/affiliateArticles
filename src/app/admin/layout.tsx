import AdminNav from "@/components/admin/AdminNav";
import { isAuthenticated } from "@/lib/auth";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const authed = await isAuthenticated();

  if (!authed) {
    return <div className="min-h-screen bg-slate-100 max-sm:[&_input]:text-base max-sm:[&_select]:text-base max-sm:[&_textarea]:text-base">{children}</div>;
  }

  return (
    <div className="min-h-screen bg-slate-100 max-sm:[&_input]:text-base max-sm:[&_select]:text-base max-sm:[&_textarea]:text-base">
      <AdminNav />
      <main className="max-w-6xl mx-auto px-3 sm:px-4 py-5 sm:py-8">{children}</main>
    </div>
  );
}
