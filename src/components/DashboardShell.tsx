"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  ClipboardList,
  FileText,
  LayoutDashboard,
  LogOut,
  Users,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Executive Desk", icon: LayoutDashboard },
  {
    href: "/dashboard/market-intelligence",
    label: "Market & Trade Intel",
    icon: BarChart3,
  },
  { href: "/dashboard/clients", label: "Clients", icon: Users },
  {
    href: "/dashboard/questionnaires",
    label: "Questionnaires",
    icon: ClipboardList,
  },
  { href: "/dashboard/reports", label: "Growth Reports", icon: FileText },
];

export default function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen flex bg-[#FAF9F5] text-[#141413]">
      {/* Sidebar */}
      <aside className="no-print w-64 shrink-0 bg-[#121417] text-stone-200 flex flex-col border-r border-white/10 hidden md:flex">
        <div className="p-5 border-b border-white/10">
          <Link href="/" className="block py-1">
            <Image
              src="/logo.png"
              alt="Gauri Corporation"
              width={140}
              height={46}
              unoptimized
              className="h-11 w-auto object-contain mx-auto"
              priority
            />
          </Link>
          <p className="text-[10px] font-mono-tabular uppercase tracking-widest text-[#D98A00] text-center mt-3">
            Consultancy Terminal
          </p>
        </div>

        <nav className="flex-1 p-4 space-y-1.5">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  active
                    ? "bg-[#B81D1D] text-white shadow-sm"
                    : "text-stone-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                <item.icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-3">
          <div className="px-3 py-2 rounded-lg bg-white/5 text-xs">
            <p className="text-stone-400">AI Consensus Engine</p>
            <p className="text-[#4ADE80] font-mono-tabular mt-0.5">
              GPT · Gemini · Claude
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-xs font-medium text-stone-300 hover:bg-white/10 hover:text-white transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Top Nav */}
        <header className="no-print md:hidden bg-[#121417] text-white px-4 py-3 flex items-center justify-between">
          <Link href="/dashboard" className="bg-white px-2 py-1 rounded">
            <Image
              src="/logo.png"
              alt="Gauri Corporation"
              width={90}
              height={30}
              className="h-7 w-auto object-contain"
            />
          </Link>
          <div className="flex items-center gap-3 text-xs">
            <Link href="/dashboard/market-intelligence">Intel</Link>
            <Link href="/dashboard/clients">Clients</Link>
            <Link href="/dashboard/reports">Reports</Link>
          </div>
        </header>

        <main className="flex-1 p-5 sm:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
