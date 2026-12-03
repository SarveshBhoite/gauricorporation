import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  ClipboardList,
  FileText,
  Sparkles,
  Users,
} from "lucide-react";
import {
  listClients,
  listGrowthReports,
  listProductAnalyses,
  listQuestionnaireResponses,
} from "@/lib/store";
import { isDatabaseConfigured } from "@/lib/prisma";

export default async function DashboardOverviewPage() {
  const [clients, analyses, responses, reports] = await Promise.all([
    listClients(),
    listProductAnalyses(),
    listQuestionnaireResponses(),
    listGrowthReports(),
  ]);

  const dbConnected = isDatabaseConfigured();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#B81D1D] font-semibold">
            Gauri Corporation · Executive Desk
          </p>
          <h1 className="font-display text-3xl font-semibold mt-1">
            Consultancy Command Center
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <span
            className={`px-3 py-1.5 rounded-full text-xs font-mono-tabular border ${
              dbConnected
                ? "bg-[#146C2E]/10 text-[#146C2E] border-[#146C2E]/30"
                : "bg-[#D98A00]/10 text-[#9A6000] border-[#D98A00]/30"
            }`}
          >
            {dbConnected ? "Neon PostgreSQL Connected" : "Demo Store (Add Neon URL in .env)"}
          </span>
          <Link
            href="/dashboard/reports"
            className="inline-flex items-center gap-2 bg-[#B81D1D] hover:bg-[#991515] text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-all"
          >
            <Sparkles className="w-4 h-4" />
            New Growth Report
          </Link>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          {
            label: "Active Clients",
            value: clients.length,
            sub: "Agriculture & Manufacturing",
            icon: Users,
            accent: "text-[#B81D1D] bg-[#B81D1D]/10",
            href: "/dashboard/clients",
          },
          {
            label: "Market Lookups",
            value: analyses.length,
            sub: "State & Export Matrices",
            icon: BarChart3,
            accent: "text-[#D98A00] bg-[#D98A00]/15",
            href: "/dashboard/market-intelligence",
          },
          {
            label: "Questionnaires",
            value: responses.length,
            sub: "Client Diagnostics Logged",
            icon: ClipboardList,
            accent: "text-[#146C2E] bg-[#146C2E]/10",
            href: "/dashboard/questionnaires",
          },
          {
            label: "Consensus Reports",
            value: reports.length,
            sub: "Multi-AI Synthesized",
            icon: FileText,
            accent: "text-[#141413] bg-[#E6E1D6]",
            href: "/dashboard/reports",
          },
        ].map((kpi) => (
          <Link
            key={kpi.label}
            href={kpi.href}
            className="bg-white p-5 rounded-2xl border border-[#E6E1D6] hover:border-[#B81D1D]/40 transition-all group"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#5C5B55]">
                {kpi.label}
              </span>
              <span className={`p-2 rounded-lg ${kpi.accent}`}>
                <kpi.icon className="w-4 h-4" />
              </span>
            </div>
            <p className="font-mono-tabular text-3xl font-bold mt-3 text-[#141413]">
              {kpi.value}
            </p>
            <p className="text-xs text-[#6B6860] mt-1 flex items-center justify-between">
              <span>{kpi.sub}</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </p>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-[#E6E1D6] p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-xl font-semibold">
              Recent Client Accounts
            </h2>
            <Link
              href="/dashboard/clients"
              className="text-xs font-semibold text-[#B81D1D] hover:underline"
            >
              Manage Clients →
            </Link>
          </div>
          <div className="divide-y divide-[#EFECE4]">
            {clients.slice(0, 4).map((c) => (
              <div key={c.id} className="py-3.5 flex items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-sm text-[#141413]">
                    {c.companyName}
                  </p>
                  <p className="text-xs text-[#5C5B55]">
                    {c.contactPerson} · {c.locationCity}, {c.locationState}
                  </p>
                </div>
                <span className="text-[11px] font-mono-tabular px-2.5 py-1 rounded bg-[#FAF9F5] border border-[#E6E1D6] text-[#3D3C38]">
                  {c.sector}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#121417] text-white rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#D98A00]">
              Instant Commodity &amp; Product Lookup
            </p>
            <h2 className="font-display text-2xl font-semibold mt-2">
              Check India State Prices &amp; Export Margins
            </h2>
            <p className="text-sm text-stone-300 mt-2 leading-relaxed">
              Enter any product (e.g., <strong>Onion</strong>,{" "}
              <strong>Turmeric</strong>, <strong>Cotton Yarn</strong>, or custom
              manufactured goods) to compare state-by-state Indian prices and
              international import/export destinations using Live APIs + AI
              Consensus.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/dashboard/market-intelligence?q=Onion"
              className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-mono-tabular transition-colors"
            >
              Analyze: Onion
            </Link>
            <Link
              href="/dashboard/market-intelligence?q=Turmeric"
              className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-mono-tabular transition-colors"
            >
              Analyze: Turmeric
            </Link>
            <Link
              href="/dashboard/market-intelligence?q=Cotton%20Yarn"
              className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-mono-tabular transition-colors"
            >
              Analyze: Cotton Yarn
            </Link>
            <Link
              href="/dashboard/market-intelligence"
              className="ml-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#146C2E] hover:bg-[#115825] text-xs font-semibold transition-colors"
            >
              Open Intelligence Tool <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
