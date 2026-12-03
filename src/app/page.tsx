import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  FileSpreadsheet,
  Globe2,
  Layers,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";

const SAMPLE_TICKER = [
  { product: "Red Onion (HS 0703)", indiaSpread: "₹2,150 → ₹3,650 / qtl", exportBest: "Saudi Arabia $560/MT", margin: "+36% Export" },
  { product: "Turmeric Finger (HS 0910)", indiaSpread: "₹13,850 → ₹16,300 / qtl", exportBest: "Germany $3,100/MT", margin: "+40% Export" },
  { product: "Cotton Yarn 30s (HS 5205)", indiaSpread: "₹258 → ₹285 / kg", exportBest: "Bangladesh $3,320/MT", margin: "+24% Export" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] text-[#141413]">
      {/* Top Corporate Strip */}
      <div className="bg-[#121417] text-[#FAF9F5] text-xs py-2 px-4 sm:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-tabular tracking-wide text-stone-300">
            GAURI CORPORATION · TRADE &amp; INDUSTRIAL GROWTH CONSULTANCY · INDIA
          </span>
          <div className="flex items-center gap-4 text-stone-300">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#146C2E]" />
              Multi-AI Consensus Engine Active
            </span>
            <span className="hidden sm:inline text-stone-500">|</span>
            <span className="hidden sm:inline font-mono-tabular">
              Agmarknet + UN Comtrade Ready
            </span>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#FAF9F5]/90 backdrop-blur-md border-b border-[#E6E1D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Gauri Corporation"
              width={140}
              height={48}
              className="h-12 w-auto object-contain"
              priority
            />
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#3D3C38]">
            <a href="#practice" className="hover:text-[#B81D1D] transition-colors">
              Practice Areas
            </a>
            <a href="#methodology" className="hover:text-[#B81D1D] transition-colors">
              Consensus Methodology
            </a>
            <a href="#workflow" className="hover:text-[#B81D1D] transition-colors">
              Consultancy Workflow
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-sm font-semibold text-[#141413] hover:text-[#B81D1D] px-3 py-2 transition-colors"
            >
              Consultant Sign In
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 bg-[#B81D1D] hover:bg-[#991515] text-white text-sm font-semibold px-5 py-2.5 rounded-lg shadow-sm transition-all"
            >
              Open Terminal
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Editorial Hero */}
      <section className="relative overflow-hidden border-b border-[#E6E1D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 lg:py-24 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-semibold tracking-wide uppercase text-[#146C2E]">
              <TrendingUp className="w-3.5 h-3.5" />
              Agriculture · Manufacturing · Global Export Advisory
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight text-[#141413]">
              Turn Regional Price Spreads &amp; Global Trade Data Into{" "}
              <span className="text-[#B81D1D] underline decoration-[#D98A00]/60 decoration-2 underline-offset-8">
                Compounding Margin.
              </span>
            </h1>

            <p className="text-lg text-[#4A4944] leading-relaxed max-w-2xl">
              Gauri Corporation equips Indian manufacturers, agri-processors, and
              exporters with state-by-state mandi &amp; industrial pricing,
              country-wise import/export benchmarks, and{" "}
              <strong className="text-[#141413] font-semibold">
                Multi-AI Consensus Growth Reports
              </strong>{" "}
              synthesized from GPT-4o, Gemini, and Claude.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2.5 bg-[#121417] hover:bg-[#23272D] text-white font-semibold px-7 py-3.5 rounded-lg shadow-md transition-all"
              >
                Launch Consultancy Desk
                <ArrowUpRight className="w-4 h-4 text-[#D98A00]" />
              </Link>
              <Link
                href="/dashboard/market-intelligence"
                className="inline-flex items-center gap-2 bg-white hover:bg-[#F3F1EA] text-[#141413] border border-[#D8D2C5] font-semibold px-6 py-3.5 rounded-lg transition-all"
              >
                Explore Market Intelligence
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#E6E1D6] max-w-xl">
              <div>
                <p className="font-mono-tabular text-2xl font-bold text-[#B81D1D]">
                  28+
                </p>
                <p className="text-xs text-[#5C5B55] mt-0.5">
                  Indian State Markets Tracked
                </p>
              </div>
              <div>
                <p className="font-mono-tabular text-2xl font-bold text-[#D98A00]">
                  3x AI
                </p>
                <p className="text-xs text-[#5C5B55] mt-0.5">
                  GPT · Gemini · Claude Consensus
                </p>
              </div>
              <div>
                <p className="font-mono-tabular text-2xl font-bold text-[#146C2E]">
                  Dual
                </p>
                <p className="text-xs text-[#5C5B55] mt-0.5">
                  Live Trade APIs + AI Synthesis
                </p>
              </div>
            </div>
          </div>

          {/* Right: Executive Trade Intelligence Preview Card */}
          <div className="lg:col-span-5">
            <div className="bg-[#121417] text-white rounded-2xl p-6 sm:p-7 shadow-2xl border border-white/10 relative">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div>
                  <p className="text-[11px] font-mono-tabular uppercase tracking-widest text-[#D98A00]">
                    Arbitrage &amp; Export Desk
                  </p>
                  <h2 className="font-display text-xl font-semibold mt-1">
                    Live Opportunity Snapshot
                  </h2>
                </div>
                <span className="px-2.5 py-1 rounded bg-[#146C2E]/25 text-[#4ADE80] text-xs font-mono-tabular border border-[#146C2E]/50">
                  HYBRID MODE
                </span>
              </div>

              <div className="space-y-4 mt-5">
                {SAMPLE_TICKER.map((item) => (
                  <div
                    key={item.product}
                    className="p-4 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#D98A00]/50 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-sm text-white">
                        {item.product}
                      </span>
                      <span className="font-mono-tabular text-xs font-semibold px-2 py-0.5 rounded bg-[#146C2E]/30 text-[#4ADE80]">
                        {item.margin}
                      </span>
                    </div>
                    <div className="mt-2.5 grid grid-cols-2 gap-2 text-xs text-stone-300 font-mono-tabular">
                      <div>
                        <span className="text-stone-500 block text-[10px]">
                          INDIA SPREAD
                        </span>
                        {item.indiaSpread}
                      </div>
                      <div>
                        <span className="text-stone-500 block text-[10px]">
                          TOP EXPORT FOB
                        </span>
                        {item.exportBest}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-stone-400">
                <span>Averaged across GPT-4o, Gemini 2.5 &amp; Claude</span>
                <Link
                  href="/dashboard/market-intelligence"
                  className="text-[#D98A00] hover:underline font-semibold inline-flex items-center gap-1"
                >
                  Run Lookup <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Practice Areas */}
      <section id="practice" className="py-20 px-4 sm:px-8 max-w-7xl mx-auto w-full">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#B81D1D] font-semibold">
            Advisory &amp; Intelligence Pillars
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold mt-2">
            Built for Real-World Trade &amp; Sectoral Growth
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-7 rounded-2xl border border-[#E6E1D6] hover:border-[#B81D1D]/40 transition-all">
            <div className="w-11 h-11 rounded-xl bg-[#B81D1D]/10 text-[#B81D1D] flex items-center justify-center mb-5">
              <BarChart3 className="w-5 h-5" />
            </div>
            <h3 className="font-display text-xl font-semibold">
              Pan-India State Arbitrage
            </h3>
            <p className="text-sm text-[#4A4944] mt-2.5 leading-relaxed">
              Compare modal, minimum, and maximum prices across Indian APMCs and
              industrial corridors to pinpoint surplus sourcing and high-deficit
              destination states.
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-[#E6E1D6] hover:border-[#D98A00]/50 transition-all">
            <div className="w-11 h-11 rounded-xl bg-[#D98A00]/15 text-[#B46E00] flex items-center justify-center mb-5">
              <Globe2 className="w-5 h-5" />
            </div>
            <h3 className="font-display text-xl font-semibold">
              Global Import &amp; Export Matrix
            </h3>
            <p className="text-sm text-[#4A4944] mt-2.5 leading-relaxed">
              Evaluate country-wise FOB &amp; landed prices, FTA tariff advantages,
              annual import volumes, and regulatory compliance notes before
              committing capital.
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-[#E6E1D6] hover:border-[#146C2E]/40 transition-all">
            <div className="w-11 h-11 rounded-xl bg-[#146C2E]/10 text-[#146C2E] flex items-center justify-center mb-5">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-display text-xl font-semibold">
              Multi-AI Consensus Engine
            </h3>
            <p className="text-sm text-[#4A4944] mt-2.5 leading-relaxed">
              Never rely on a single model&apos;s bias. We query GPT, Gemini, and
              Claude in parallel, average their margin projections, and synthesize
              one executive roadmap.
            </p>
          </div>
        </div>
      </section>

      {/* Methodology & Workflow */}
      <section
        id="methodology"
        className="bg-white border-y border-[#E6E1D6] py-20 px-4 sm:px-8"
      >
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#146C2E] font-semibold">
              Dual-Source Verification
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold">
              Switch Seamlessly Between Live Market APIs &amp; AI Intelligence
            </h2>
            <p className="text-[#4A4944] leading-relaxed">
              Whether your client trades perishable horticulture like Nashik Red
              Onion or engineered goods like Cotton Yarn and Steel Fasteners,
              Gauri Corporation lets you toggle between{" "}
              <strong>Live API Feeds</strong>, <strong>AI Consensus</strong>, or{" "}
              <strong>Hybrid Verification</strong>.
            </p>
            <ul className="space-y-3 text-sm text-[#2E2D2A]">
              {[
                "Modular hooks for data.gov.in (Agmarknet) & UN Comtrade trade APIs",
                "Structured client diagnostic questionnaires tailored by sector",
                "Side-by-side GPT vs. Gemini vs. Claude breakdown + averaged consensus",
                "One-click Branded Executive PDF export for client boardrooms",
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#146C2E] shrink-0 mt-0.5" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div id="workflow" className="grid gap-4">
            {[
              {
                step: "01",
                title: "Client Profile & Diagnostic Questionnaire",
                desc: "Capture production capacity, procurement cost, certifications, and growth goals.",
                icon: FileSpreadsheet,
                color: "text-[#B81D1D]",
              },
              {
                step: "02",
                title: "Product Price & Export Arbitrage Lookup",
                desc: "Pull state-wise Indian prices and global export/import margins via API + AI.",
                icon: Layers,
                color: "text-[#D98A00]",
              },
              {
                step: "03",
                title: "Multi-AI Consensus & Branded PDF Report",
                desc: "Average projections across leading AI models into a 90-day & 1-year growth plan.",
                icon: ShieldCheck,
                color: "text-[#146C2E]",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="flex items-start gap-4 p-5 rounded-xl bg-[#FAF9F5] border border-[#E6E1D6]"
              >
                <span className={`font-mono-tabular text-lg font-bold ${item.color}`}>
                  {item.step}
                </span>
                <div className="flex-1">
                  <h3 className="font-semibold text-base text-[#141413]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#5C5B55] mt-1">{item.desc}</p>
                </div>
                <item.icon className={`w-5 h-5 ${item.color} shrink-0`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#121417] text-stone-300 py-12 px-4 sm:px-8 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <Image
              src="/logo.png"
              alt="Gauri Corporation"
              width={110}
              height={38}
              className="h-10 w-auto object-contain"
            />
            <div>
              <p className="font-display text-white font-semibold">
                Gauri Corporation
              </p>
              <p className="text-xs text-stone-400">
                Market Demand Intelligence &amp; Business Growth Consultancy
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6 text-xs text-stone-400">
            <Link href="/login" className="hover:text-white transition-colors">
              Consultant Sign In
            </Link>
            <Link href="/dashboard" className="hover:text-white transition-colors">
              Consultancy Dashboard
            </Link>
            <span>© 2026 Gauri Corporation</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
