"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Printer,
  ShieldAlert,
} from "lucide-react";
import type { GrowthReportDTO } from "@/types/domain";

export default function ReportDetailPage() {
  const params = useParams<{ id: string }>();
  const [report, setReport] = useState<GrowthReportDTO | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/reports");
      const data = (await res.json()) as { reports: GrowthReportDTO[] };
      const found = (data.reports || []).find((r) => r.id === params.id) ?? null;
      setReport(found);
      setLoading(false);
    }
    void load();
  }, [params.id]);

  if (loading) {
    return (
      <div className="p-10 text-center text-sm text-[#5C5B55]">
        Loading executive report...
      </div>
    );
  }

  if (!report) {
    return (
      <div className="p-10 text-center space-y-3">
        <p className="text-sm text-[#B81D1D]">Report not found.</p>
        <Link
          href="/dashboard/reports"
          className="text-xs font-semibold underline"
        >
          Back to Reports
        </Link>
      </div>
    );
  }

  const c = report.consensusReport;

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Action Bar (hidden when printing PDF) */}
      <div className="no-print flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/dashboard/reports"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A4944] hover:text-[#141413]"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Reports
        </Link>

        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 bg-[#121417] hover:bg-[#23272D] text-white text-xs font-semibold px-5 py-2.5 rounded-lg shadow-sm transition-all"
        >
          <Printer className="w-4 h-4 text-[#D98A00]" />
          Download Branded PDF
        </button>
      </div>

      {/* Branded Report Header */}
      <div className="bg-white p-8 rounded-2xl border border-[#E6E1D6] space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E6E1D6]">
          <div className="flex items-center gap-4">
            <Image
              src="/logo.png"
              alt="Gauri Corporation"
              width={130}
              height={44}
              className="h-11 w-auto object-contain"
            />
            <div>
              <p className="text-[10px] font-mono-tabular uppercase tracking-widest text-[#B81D1D] font-semibold">
                Confidential Business Growth Advisory
              </p>
              <p className="text-xs text-[#5C5B55]">
                Prepared on{" "}
                {new Date(report.createdAt).toLocaleDateString("en-IN", {
                  dateStyle: "long",
                })}
              </p>
            </div>
          </div>

          <div className="text-right font-mono-tabular">
            <p className="text-xs text-[#5C5B55]">Consensus Agreement</p>
            <p className="text-xl font-bold text-[#146C2E]">
              {c.modelAgreementScore}%
            </p>
          </div>
        </div>

        <div>
          <h1 className="font-display text-3xl font-semibold text-[#141413]">
            {report.title}
          </h1>
          <p className="text-sm text-[#4A4944] mt-3 leading-relaxed">
            {c.executiveSummary}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 pt-2">
          <div className="p-4 rounded-xl bg-[#FAF9F5] border border-[#E6E1D6]">
            <p className="text-[11px] uppercase text-[#6B6860] font-semibold">
              Averaged Gross Margin
            </p>
            <p className="font-mono-tabular text-2xl font-bold text-[#146C2E] mt-1">
              {c.averagedProjectedMarginPct}%
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#FAF9F5] border border-[#E6E1D6]">
            <p className="text-[11px] uppercase text-[#6B6860] font-semibold">
              Confidence Score
            </p>
            <p className="font-mono-tabular text-2xl font-bold text-[#B81D1D] mt-1">
              {c.averagedConfidenceScore}/100
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#FAF9F5] border border-[#E6E1D6]">
            <p className="text-[11px] uppercase text-[#6B6860] font-semibold">
              Models Synthesized
            </p>
            <p className="font-mono-tabular text-2xl font-bold text-[#D98A00] mt-1">
              {c.modelBreakdown.length}
            </p>
          </div>
        </div>
      </div>

      {/* Top States & Export Destinations */}
      <div className="grid md:grid-cols-2 gap-6 print-break-inside-avoid">
        <div className="bg-white p-6 rounded-2xl border border-[#E6E1D6] space-y-4">
          <h2 className="font-display text-xl font-semibold">
            Priority Domestic States (India)
          </h2>
          <div className="space-y-3">
            {c.topDomesticStates.map((st) => (
              <div
                key={st.state}
                className="p-4 rounded-xl bg-[#FAF9F5] border border-[#E6E1D6]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-sm">{st.state}</span>
                  <span className="font-mono-tabular text-xs font-bold text-[#B81D1D]">
                    ₹{st.targetPriceInr.toLocaleString("en-IN")}
                  </span>
                </div>
                <p className="text-xs text-[#5C5B55] mt-1">{st.rationale}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-[#E6E1D6] space-y-4">
          <h2 className="font-display text-xl font-semibold">
            Priority Export Destinations
          </h2>
          <div className="space-y-3">
            {c.topExportDestinations.map((ex) => (
              <div
                key={ex.country}
                className="p-4 rounded-xl bg-[#FAF9F5] border border-[#E6E1D6]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-sm">{ex.country}</span>
                  <span className="font-mono-tabular text-xs font-bold text-[#146C2E]">
                    ${ex.targetFobUsdPerMt}/MT (+{ex.estimatedMarginPct}%)
                  </span>
                </div>
                <p className="text-xs text-[#5C5B55] mt-1">{ex.rationale}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Growth Roadmap */}
      <div className="bg-white p-6 rounded-2xl border border-[#E6E1D6] space-y-6 print-break-inside-avoid">
        <div>
          <h2 className="font-display text-xl font-semibold">
            Pricing &amp; Arbitrage Strategy
          </h2>
          <p className="text-sm text-[#4A4944] mt-2 leading-relaxed">
            {c.pricingAndArbitrageStrategy}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 pt-4 border-t border-[#EFECE4]">
          <div>
            <h3 className="text-xs font-mono-tabular uppercase tracking-wider text-[#B81D1D] font-semibold mb-3">
              90-Day Execution Plan
            </h3>
            <ul className="space-y-2.5 text-sm">
              {c.ninetyDayActionPlan.map((step) => (
                <li key={step} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#146C2E] shrink-0 mt-0.5" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-mono-tabular uppercase tracking-wider text-[#146C2E] font-semibold mb-3">
              1-Year Compounding Scale Plan
            </h3>
            <ul className="space-y-2.5 text-sm">
              {c.oneYearGrowthPlan.map((step) => (
                <li key={step} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D98A00] shrink-0 mt-0.5" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Risk Matrix */}
      <div className="bg-white p-6 rounded-2xl border border-[#E6E1D6] space-y-4 print-break-inside-avoid">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-[#B81D1D]" />
          <h2 className="font-display text-xl font-semibold">
            Risk &amp; Compliance Mitigation Matrix
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {c.riskMatrix.map((r) => (
            <div
              key={r.risk}
              className="p-4 rounded-xl bg-[#FAF9F5] border border-[#E6E1D6]"
            >
              <span className="text-[10px] font-mono-tabular uppercase px-2 py-0.5 rounded bg-[#B81D1D]/10 text-[#B81D1D] font-semibold">
                {r.severity} Risk
              </span>
              <p className="font-semibold text-sm mt-2">{r.risk}</p>
              <p className="text-xs text-[#5C5B55] mt-1">{r.mitigation}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Model-by-Model Breakdown */}
      <div className="bg-white p-6 rounded-2xl border border-[#E6E1D6] space-y-4 print-break-inside-avoid">
        <h2 className="font-display text-xl font-semibold">
          Individual AI Model Breakdown (Averaged Into Consensus)
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          {c.modelBreakdown.map((m) => (
            <div
              key={m.modelId}
              className="p-4 rounded-xl bg-[#FAF9F5] border border-[#E6E1D6] space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold text-sm">{m.modelLabel}</span>
                <span className="text-[10px] font-mono-tabular px-2 py-0.5 rounded bg-white border border-[#E6E1D6]">
                  {m.isSimulated ? "Structured" : "Live API"}
                </span>
              </div>
              <div className="flex items-center gap-3 text-xs font-mono-tabular">
                <span className="text-[#146C2E] font-bold">
                  Margin: {m.projectedMarginPct}%
                </span>
                <span className="text-[#5C5B55]">
                  Conf: {m.confidenceScore}/100
                </span>
              </div>
              <p className="text-xs text-[#4A4944] leading-relaxed">
                {m.executiveSummary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
