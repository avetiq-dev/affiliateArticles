"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/articles", label: "Articles" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/ads", label: "Ads" },
];

export default function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <nav className="flex items-center justify-between bg-slate-900 text-white px-4 py-3">
      <div className="flex items-center gap-4">
        <span className="font-bold">Admin</span>
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={`text-sm px-2 py-1 rounded-md ${
              pathname === l.href ? "bg-slate-700" : "hover:bg-slate-800"
            }`}
          >
            {l.label}
          </Link>
        ))}
      </div>
      <button
        onClick={handleLogout}
        className="text-sm bg-red-600 hover:bg-red-700 px-3 py-1.5 rounded-md"
      >
        Log out
      </button>
    </nav>
  );
}
