"use client";

import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Globe2,
  MapPin,
  Search,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import type { DataSourceMode, ProductIntelligenceResult } from "@/types/domain";

const PRESETS = ["Onion", "Turmeric", "Cotton Yarn", "Steel Fasteners"];

export default function MarketIntelligencePage() {
  const [query, setQuery] = useState("Onion");
  const [mode, setMode] = useState<DataSourceMode>("HYBRID");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ProductIntelligenceResult | null>(null);
  const [error, setError] = useState("");

  async function runAnalysis(productName: string, selectedMode: DataSourceMode) {
    if (!productName.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/market-intelligence", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productName: productName.trim(),
          mode: selectedMode,
          save: true,
        }),
      });
      const data = (await res.json()) as {
        analysis?: ProductIntelligenceResult;
        error?: string;
      };
      if (!res.ok || !data.analysis) {
        setError(data.error || "Failed to analyze product");
      } else {
        setResult(data.analysis);
      }
    } catch {
      setError("Network error while fetching market intelligence.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const initialQ = params.get("q") || "Onion";
    setQuery(initialQ);
    void runAnalysis(initialQ, "HYBRID");
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#B81D1D] font-semibold">
          Pan-India &amp; Global Trade Intelligence
        </p>
        <h1 className="font-display text-3xl font-semibold mt-1">
          Product Price, Demand &amp; Export Arbitrage
        </h1>
      </div>

      {/* Search & Mode Bar */}
      <div className="bg-white p-5 rounded-2xl border border-[#E6E1D6] space-y-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void runAnalysis(query, mode);
          }}
          className="flex flex-col lg:flex-row gap-3"
        >
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#78756E] absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter any commodity or manufactured product (e.g., Onion, Turmeric, Cotton Yarn)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#D8D2C5] bg-[#FAF9F5] text-sm focus:outline-none focus:ring-2 focus:ring-[#B81D1D]/30 focus:border-[#B81D1D]"
            />
          </div>

          <div className="flex items-center gap-1.5 bg-[#FAF9F5] p-1 rounded-xl border border-[#E6E1D6]">
            {(
              [
                { id: "HYBRID", label: "Hybrid (API + AI)" },
                { id: "API", label: "Market API" },
                { id: "AI_CONSENSUS", label: "AI Consensus" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setMode(opt.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  mode === opt.id
                    ? "bg-[#121417] text-white shadow-sm"
                    : "text-[#5C5B55] hover:text-[#141413]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 bg-[#B81D1D] hover:bg-[#991515] disabled:opacity-60 text-white text-sm font-semibold px-6 py-2.5 rounded-xl transition-all"
          >
            <Sparkles className="w-4 h-4" />
            {loading ? "Analyzing..." : "Analyze Market"}
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[#6B6860] font-medium">Quick Lookups:</span>
          {PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => {
                setQuery(preset);
                void runAnalysis(preset, mode);
              }}
              className="px-3 py-1 rounded-full bg-[#FAF9F5] hover:bg-[#EFECE4] border border-[#E6E1D6] text-[#2E2D2A] font-medium transition-colors"
            >
              {preset}
            </button>
          ))}
        </div>

        {error && (
          <p className="text-xs text-[#B81D1D] font-medium">{error}</p>
        )}
      </div>

      {result && (
        <>
          {/* Product Header & KPI Strip */}
          <div className="bg-[#121417] text-white rounded-2xl p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-mono-tabular px-2.5 py-0.5 rounded bg-white/10 text-[#D98A00]">
                    HS {result.hsCode}
                  </span>
                  <span className="text-xs text-stone-400">
                    {result.category}
                  </span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold mt-2 capitalize">
                  {result.productName}
                </h2>
              </div>
              <div className="text-right text-xs font-mono-tabular">
                <span className="px-3 py-1 rounded-full bg-[#146C2E]/30 text-[#4ADE80] border border-[#146C2E]/50">
                  {result.providerMetadata.apiUsed
                    ? "Live API Feed"
                    : "Curated + AI Mode"}{" "}
                  · {result.dataSourceMode}
                </span>
              </div>
            </div>

            <p className="text-sm text-stone-300 leading-relaxed bg-white/5 p-4 rounded-xl border border-white/10">
              <strong className="text-[#D98A00]">Arbitrage Insight: </strong>
              {result.arbitrageSummary}
            </p>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
              <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10">
                <p className="text-[11px] uppercase tracking-wider text-stone-400">
                  India Avg Price
                </p>
                <p className="font-mono-tabular text-2xl font-bold mt-1">
                  ₹{result.domesticAvgPrice.toLocaleString("en-IN")}
                </p>
                <p className="text-[11px] text-stone-400 mt-0.5">
                  {result.unit}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10">
                <p className="text-[11px] uppercase tracking-wider text-stone-400">
                  Domestic Range
                </p>
                <p className="font-mono-tabular text-xl font-bold mt-1">
                  ₹{result.domesticMinPrice.toLocaleString("en-IN")} – ₹
                  {result.domesticMaxPrice.toLocaleString("en-IN")}
                </p>
                <p className="text-[11px] text-[#4ADE80] mt-0.5">
                  Interstate Spread
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10">
                <p className="text-[11px] uppercase tracking-wider text-stone-400">
                  Avg Export FOB
                </p>
                <p className="font-mono-tabular text-2xl font-bold text-[#D98A00] mt-1">
                  ${result.exportAvgPriceUsd.toLocaleString("en-US")}/MT
                </p>
                <p className="text-[11px] text-stone-400 mt-0.5">
                  Import Benchmark: ${result.importAvgPriceUsd}/MT
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10">
                <p className="text-[11px] uppercase tracking-wider text-stone-400">
                  Demand &amp; YoY Growth
                </p>
                <p className="font-mono-tabular text-2xl font-bold text-[#4ADE80] mt-1">
                  {result.demandIndex}/100
                </p>
                <p className="text-[11px] text-[#4ADE80] mt-0.5 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" /> +{result.yoyGrowthPct}% YoY
                </p>
              </div>
            </div>
          </div>

          {/* State Price Chart + Table */}
          <div className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-[#E6E1D6]">
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="w-4 h-4 text-[#B81D1D]" />
                <h3 className="font-display text-lg font-semibold">
                  State-Wise Price Comparison (INR)
                </h3>
              </div>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={result.statePrices}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#EFECE4" />
                    <XAxis
                      dataKey="state"
                      tick={{ fontSize: 11, fill: "#4A4944" }}
                    />
                    <YAxis tick={{ fontSize: 11, fill: "#4A4944" }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#121417",
                        border: "none",
                        borderRadius: "8px",
                        color: "#fff",
                        fontSize: "12px",
                      }}
                    />
                    <Bar
                      dataKey="modalPriceInr"
                      name="Modal Price (INR)"
                      fill="#B81D1D"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-[#E6E1D6] overflow-x-auto">
              <h3 className="font-display text-lg font-semibold mb-4">
                Indian Mandi &amp; Industrial Hub Breakdown
              </h3>
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E6E1D6] text-[#6B6860] uppercase font-mono-tabular">
                    <th className="pb-3">State / Hub</th>
                    <th className="pb-3">Modal Price</th>
                    <th className="pb-3">Min – Max</th>
                    <th className="pb-3">Demand</th>
                    <th className="pb-3">Supply</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFECE4]">
                  {result.statePrices.map((s) => (
                    <tr key={`${s.state}-${s.mandiOrHub}`}>
                      <td className="py-3 pr-3">
                        <p className="font-semibold text-[#141413]">{s.state}</p>
                        <p className="text-[11px] text-[#6B6860]">
                          {s.mandiOrHub}
                        </p>
                      </td>
                      <td className="py-3 font-mono-tabular font-bold text-[#141413]">
                        ₹{s.modalPriceInr.toLocaleString("en-IN")}
                      </td>
                      <td className="py-3 font-mono-tabular text-[#5C5B55]">
                        ₹{s.minPriceInr.toLocaleString("en-IN")} – ₹
                        {s.maxPriceInr.toLocaleString("en-IN")}
                      </td>
                      <td className="py-3 font-mono-tabular font-semibold">
                        {s.demandScore}/100
                      </td>
                      <td className="py-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${
                            s.supplyStatus === "Deficit"
                              ? "bg-[#B81D1D]/10 text-[#B81D1D]"
                              : s.supplyStatus === "Surplus"
                                ? "bg-[#146C2E]/10 text-[#146C2E]"
                                : "bg-[#D98A00]/15 text-[#9A6000]"
                          }`}
                        >
                          {s.supplyStatus}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Country-Wise Import/Export Matrix */}
          <div className="bg-white p-6 rounded-2xl border border-[#E6E1D6] overflow-x-auto">
            <div className="flex items-center gap-2 mb-4">
              <Globe2 className="w-4 h-4 text-[#146C2E]" />
              <h3 className="font-display text-lg font-semibold">
                Global Export &amp; Import Country Matrix
              </h3>
            </div>
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#E6E1D6] text-[#6B6860] uppercase font-mono-tabular">
                  <th className="pb-3">Country</th>
                  <th className="pb-3">Flow</th>
                  <th className="pb-3">FOB Price</th>
                  <th className="pb-3">Landed Price</th>
                  <th className="pb-3">Tariff</th>
                  <th className="pb-3">Margin Opp.</th>
                  <th className="pb-3">Compliance &amp; Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFECE4]">
                {result.countryTrade.map((c) => (
                  <tr key={c.country}>
                    <td className="py-3.5 pr-3">
                      <p className="font-semibold text-[#141413]">
                        {c.country}
                      </p>
                      <p className="text-[11px] text-[#6B6860]">{c.region}</p>
                    </td>
                    <td className="py-3.5">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-mono-tabular font-semibold ${
                          c.tradeType === "EXPORT"
                            ? "bg-[#146C2E]/10 text-[#146C2E]"
                            : "bg-stone-200 text-stone-700"
                        }`}
                      >
                        {c.tradeType}
                      </span>
                    </td>
                    <td className="py-3.5 font-mono-tabular font-bold">
                      ${c.fobPriceUsdPerMt}/MT
                    </td>
                    <td className="py-3.5 font-mono-tabular text-[#5C5B55]">
                      ${c.landedPriceUsdPerMt}/MT
                    </td>
                    <td className="py-3.5 font-mono-tabular">{c.tariffPct}%</td>
                    <td className="py-3.5 font-mono-tabular font-bold text-[#146C2E]">
                      +{c.marginOpportunityPct}%
                    </td>
                    <td className="py-3.5 text-[#4A4944] max-w-xs">
                      {c.complianceNotes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
