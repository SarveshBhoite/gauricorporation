"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, FileText, Sparkles } from "lucide-react";
import type {
  ClientDTO,
  DataSourceMode,
  GrowthReportDTO,
} from "@/types/domain";

export default function ReportsPage() {
  const [clients, setClients] = useState<ClientDTO[]>([]);
  const [reports, setReports] = useState<GrowthReportDTO[]>([]);

  const [clientId, setClientId] = useState("");
  const [productName, setProductName] = useState("Onion");
  const [dataSourceMode, setDataSourceMode] = useState<DataSourceMode>("HYBRID");
  const [models, setModels] = useState<Array<"openai" | "gemini" | "claude">>([
    "openai",
    "gemini",
    "claude",
  ]);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");

  async function loadData() {
    const [cRes, rRes] = await Promise.all([
      fetch("/api/clients"),
      fetch("/api/reports"),
    ]);
    const cData = (await cRes.json()) as { clients: ClientDTO[] };
    const rData = (await rRes.json()) as { reports: GrowthReportDTO[] };
    setClients(cData.clients || []);
    setReports(rData.reports || []);
    if (cData.clients?.[0] && !clientId) {
      setClientId(cData.clients[0].id);
      if (cData.clients[0].primaryProducts[0]) {
        setProductName(cData.clients[0].primaryProducts[0]);
      }
    }
  }

  useEffect(() => {
    void loadData();
  }, []);

  function toggleModel(m: "openai" | "gemini" | "claude") {
    setModels((prev) =>
      prev.includes(m)
        ? prev.length > 1
          ? prev.filter((x) => x !== m)
          : prev
        : [...prev, m]
    );
  }

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    if (!clientId || !productName.trim()) return;
    setGenerating(true);
    setError("");
    try {
      const res = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientId,
          productName: productName.trim(),
          dataSourceMode,
          models,
        }),
      });
      const data = (await res.json()) as {
        report?: GrowthReportDTO;
        error?: string;
      };
      if (!res.ok || !data.report) {
        setError(data.error || "Failed to generate report");
      } else {
        await loadData();
      }
    } catch {
      setError("Network error while generating report.");
    } finally {
      setGenerating(false);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#B81D1D] font-semibold">
          Multi-AI Consensus Synthesis
        </p>
        <h1 className="font-display text-3xl font-semibold mt-1">
          Business Growth &amp; Market Reports
        </h1>
      </div>

      {/* Generator Card */}
      <form
        onSubmit={handleGenerate}
        className="bg-white p-6 rounded-2xl border border-[#E6E1D6] space-y-5"
      >
        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-[#5C5B55] mb-1.5">
              Client
            </label>
            <select
              value={clientId}
              onChange={(e) => {
                setClientId(e.target.value);
                const found = clients.find((c) => c.id === e.target.value);
                if (found?.primaryProducts[0]) {
                  setProductName(found.primaryProducts[0]);
                }
              }}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8D2C5] bg-[#FAF9F5] text-sm"
            >
              {clients.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.companyName}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-[#5C5B55] mb-1.5">
              Target Product / Commodity
            </label>
            <input
              required
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8D2C5] bg-[#FAF9F5] text-sm"
              placeholder="Onion, Turmeric, Cotton Yarn..."
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-[#5C5B55] mb-1.5">
              Market Data Source
            </label>
            <select
              value={dataSourceMode}
              onChange={(e) =>
                setDataSourceMode(e.target.value as DataSourceMode)
              }
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8D2C5] bg-[#FAF9F5] text-sm"
            >
              <option value="HYBRID">Hybrid (Live API + AI)</option>
              <option value="API">Market &amp; Trade APIs Only</option>
              <option value="AI_CONSENSUS">AI Consensus Only</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#EFECE4]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-[#5C5B55] mr-1">
              AI Models to Average:
            </span>
            {(
              [
                { id: "openai", label: "OpenAI GPT-4o" },
                { id: "gemini", label: "Google Gemini 2.5" },
                { id: "claude", label: "Anthropic Claude 3.5" },
              ] as const
            ).map((m) => {
              const active = models.includes(m.id);
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => toggleModel(m.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                    active
                      ? "bg-[#121417] text-white border-[#121417]"
                      : "bg-[#FAF9F5] text-[#5C5B55] border-[#D8D2C5]"
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>

          <button
            type="submit"
            disabled={generating}
            className="inline-flex items-center gap-2 bg-[#146C2E] hover:bg-[#115825] disabled:opacity-60 text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition-all"
          >
            <Sparkles className="w-4 h-4" />
            {generating
              ? "Running Multi-AI Consensus..."
              : "Generate Consensus Report"}
          </button>
        </div>

        {error && <p className="text-xs text-[#B81D1D]">{error}</p>}
      </form>

      {/* Report Archive */}
      <div className="space-y-4">
        <h2 className="font-display text-xl font-semibold">
          Generated Consultancy Reports ({reports.length})
        </h2>

        {reports.length === 0 ? (
          <div className="bg-white p-10 rounded-2xl border border-dashed border-[#D8D2C5] text-center text-sm text-[#6B6860]">
            No reports generated yet. Select a client and product above to run
            your first Multi-AI Consensus Growth Report.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-5">
            {reports.map((rep) => (
              <Link
                key={rep.id}
                href={`/dashboard/reports/${rep.id}`}
                className="bg-white p-6 rounded-2xl border border-[#E6E1D6] hover:border-[#B81D1D]/50 transition-all flex flex-col justify-between gap-4 group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono-tabular px-2.5 py-0.5 rounded bg-[#146C2E]/10 text-[#146C2E] font-semibold">
                      {rep.consensusReport.averagedProjectedMarginPct}% Avg
                      Margin
                    </span>
                    <span className="text-[11px] font-mono-tabular text-[#6B6860]">
                      Confidence {rep.confidenceScore}/100
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold mt-3 group-hover:text-[#B81D1D] transition-colors">
                    {rep.title}
                  </h3>
                  <p className="text-xs text-[#5C5B55] mt-2 line-clamp-2">
                    {rep.consensusReport.executiveSummary}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#EFECE4] flex items-center justify-between text-xs">
                  <span className="font-mono-tabular text-[#6B6860] flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5" />
                    {rep.modelsUsed.length} Models Averaged
                  </span>
                  <span className="font-semibold text-[#B81D1D] inline-flex items-center gap-1">
                    Open Executive Report <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
