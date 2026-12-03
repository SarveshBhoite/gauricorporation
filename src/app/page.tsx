import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Building2,
  CheckCircle2,
  Globe2,
  Mail,
  MapPin,
  Phone,
  Quote,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";

const SERVICES = [
  {
    title: "Market Demand & Price Advisory",
    desc: "Deep regional and national market intelligence across Indian states to help producers and manufacturers identify high-demand corridors and optimize pricing.",
    icon: TrendingUp,
    accent: "text-[#B81D1D] bg-[#B81D1D]/10",
  },
  {
    title: "Global Export & Trade Strategy",
    desc: "End-to-end export readiness, country-wise landed cost benchmarking, FTA tariff optimization, and international buyer-corridor mapping.",
    icon: Globe2,
    accent: "text-[#146C2E] bg-[#146C2E]/10",
  },
  {
    title: "Business Growth & Turnaround",
    desc: "Structured 90-day and 1-year operational roadmaps for agriculture enterprises, textile mills, and manufacturing units seeking sustainable margin expansion.",
    icon: Briefcase,
    accent: "text-[#D98A00] bg-[#D98A00]/15",
  },
  {
    title: "Supply Chain & Procurement",
    desc: "Sourcing optimization from surplus belts to deficit consumption hubs, reducing intermediary leakage and stabilizing working capital.",
    icon: ShieldCheck,
    accent: "text-[#141413] bg-[#E6E1D6]",
  },
];

const PORTFOLIO_CASES = [
  {
    sector: "Agriculture & Horticulture",
    client: "Western India Agro-Processing Cluster",
    outcome: "+34% Net Realization",
    summary:
      "Restructured interstate distribution from Maharashtra surplus mandis into southern deficit hubs and GCC export contracts.",
  },
  {
    sector: "Textiles & Spinning",
    client: "Gujarat Combed Yarn Manufacturer",
    outcome: "2.1x Export Volume",
    summary:
      "Benchmarked Bangladesh, Vietnam, and EU landed margins to shift 45% of plant capacity into higher-margin contracted exports.",
  },
  {
    sector: "Spices & Value-Added Foods",
    client: "South India Turmeric & Spice Producer",
    outcome: "+28% Gross Margin",
    summary:
      "Guided quality-grade standardization and compliance certification for direct institutional buyers in the US and Europe.",
  },
];

export default function CompanyHomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Gauri Corporation",
    description:
      "Business growth, market demand analysis, and export strategy consultancy for Indian agriculture, manufacturing, textiles, and industrial enterprises.",
    areaServed: ["India", "United Arab Emirates", "Southeast Asia", "Europe", "North America"],
    email: "contact@gauricorp.in",
    telephone: "+91-98230-00000",
    address: {
      "@type": "PostalAddress",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] text-[#141413]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Top Corporate Bar */}
      <div className="bg-[#121417] text-stone-300 text-xs py-2 px-4 sm:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-tabular tracking-wide">
            GAURI CORPORATION · STRATEGIC TRADE &amp; BUSINESS CONSULTANCY
          </span>
          <div className="flex items-center gap-5">
            <a
              href="mailto:contact@gauricorp.in"
              className="hover:text-white transition-colors"
            >
              contact@gauricorp.in
            </a>
            <span className="hidden sm:inline text-stone-600">|</span>
            <span className="hidden sm:inline font-mono-tabular">
              India · Middle East · Global Trade
            </span>
          </div>
        </div>
      </div>

      {/* Header / Navbar */}
      <header className="sticky top-0 z-40 bg-[#FAF9F5]/95 backdrop-blur-md border-b border-[#E6E1D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.png"
              alt="Gauri Corporation"
              width={150}
              height={52}
              unoptimized
              className="h-12 w-auto object-contain"
              priority
            />
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#3D3C38]">
            <a href="#about" className="hover:text-[#B81D1D] transition-colors">
              About Us
            </a>
            <a
              href="#leadership"
              className="hover:text-[#B81D1D] transition-colors"
            >
              Leadership
            </a>
            <a
              href="#services"
              className="hover:text-[#B81D1D] transition-colors"
            >
              Services
            </a>
            <a
              href="#portfolio"
              className="hover:text-[#B81D1D] transition-colors"
            >
              Portfolio
            </a>
            <a
              href="#contact"
              className="hover:text-[#B81D1D] transition-colors"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-[#141413] hover:text-[#B81D1D] px-3 py-2 transition-colors"
            >
              Book Consultation
            </a>
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 bg-[#121417] hover:bg-[#23272D] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-lg transition-all"
            >
              Consultant Portal
              <ArrowUpRight className="w-4 h-4 text-[#D98A00]" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#E6E1D6] bg-[radial-gradient(#D8D2C5_1px,transparent_1px)] [background-size:24px_24px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-8 pb-10 lg:pt-10 lg:pb-12 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-6 bg-[#FAF9F5]/85 backdrop-blur-sm p-2 sm:p-4 rounded-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-semibold uppercase tracking-wider text-[#146C2E] shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#146C2E] animate-pulse" />
              Trusted Business &amp; Trade Advisory
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.6rem] font-semibold leading-[1.06] tracking-tight text-[#141413]">
              Empowering{" "}
              <span className="text-[#B81D1D] underline decoration-[#D98A00]/60 decoration-2 underline-offset-8">
                Indian Enterprises
              </span>{" "}
              to Scale Across Domestic &amp; Global Markets.
            </h1>

            <p className="text-base sm:text-lg text-[#4A4944] leading-relaxed max-w-2xl">
              Gauri Corporation is a specialized business growth and market
              strategy consultancy partnering with manufacturers, agricultural
              producers, and exporters to unlock higher margins, stronger
              distribution, and sustainable international expansion.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-[#B81D1D] hover:bg-[#991515] text-white font-semibold px-7 py-3.5 rounded-lg shadow-sm transition-all"
              >
                Schedule a Strategy Call
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 bg-white hover:bg-[#F3F1EA] text-[#141413] border border-[#D8D2C5] font-semibold px-6 py-3.5 rounded-lg transition-all"
              >
                Explore Our Portfolio
              </a>
            </div>
          </div>

          {/* Right: Animated Architectural Growth Pillars */}
          <div className="lg:col-span-5">
            <div className="relative bg-[#121417] text-white rounded-3xl p-7 sm:p-8 shadow-2xl border border-white/10 overflow-hidden">
              {/* Subtle Orbital Arc */}
              <div className="pointer-events-none absolute -right-16 -top-16 w-64 h-64 rounded-full border border-[#D98A00]/20" />
              <div className="pointer-events-none absolute -left-12 -bottom-12 w-56 h-56 rounded-full border border-[#146C2E]/25" />

              <div className="relative flex items-center justify-between pb-5 border-b border-white/10">
                <div>
                  <p className="text-[11px] font-mono-tabular uppercase tracking-widest text-[#D98A00]">
                    Gauri Corporation
                  </p>
                  <h2 className="font-display text-xl font-semibold mt-0.5">
                    3-Pillar Growth Architecture
                  </h2>
                </div>
                <Award className="w-6 h-6 text-[#D98A00]" />
              </div>

              {/* Animated Rising Bars Visual */}
              <div className="relative mt-7 mb-6 flex items-end justify-center gap-4 h-44 px-2">
                <div className="flex-1 flex flex-col items-center gap-2 animate-float-slow">
                  <span className="font-mono-tabular text-xs font-bold text-[#F87171]">
                    120+
                  </span>
                  <div className="w-full h-24 rounded-t-xl bg-gradient-to-t from-[#991515] to-[#DC2626] shadow-lg flex items-end p-3">
                    <span className="text-[10px] font-mono-tabular uppercase tracking-wider text-white/90">
                      Clients
                    </span>
                  </div>
                </div>

                <div
                  className="flex-1 flex flex-col items-center gap-2 animate-float-slow"
                  style={{ animationDelay: "0.8s" }}
                >
                  <span className="font-mono-tabular text-xs font-bold text-[#FBBF24]">
                    28+
                  </span>
                  <div className="w-full h-32 rounded-t-xl bg-gradient-to-t from-[#B46E00] to-[#F59E0B] shadow-lg flex items-end p-3">
                    <span className="text-[10px] font-mono-tabular uppercase tracking-wider text-white/95">
                      States
                    </span>
                  </div>
                </div>

                <div
                  className="flex-1 flex flex-col items-center gap-2 animate-float-slow"
                  style={{ animationDelay: "1.6s" }}
                >
                  <span className="font-mono-tabular text-xs font-bold text-[#4ADE80]">
                    +38%
                  </span>
                  <div className="w-full h-40 rounded-t-xl bg-gradient-to-t from-[#115825] to-[#16A34A] shadow-lg flex items-end p-3">
                    <span className="text-[10px] font-mono-tabular uppercase tracking-wider text-white/95">
                      Margin
                    </span>
                  </div>
                </div>
              </div>

              <p className="relative text-xs text-stone-400 leading-relaxed pt-4 border-t border-white/10">
                Serving Agriculture, Horticulture, Textiles, FMCG, and
                Industrial Manufacturing across 18+ global export corridors.
              </p>
            </div>
          </div>
        </div>

        {/* Continuous Trade Corridor Marquee */}
        <div className="border-t border-[#E6E1D6] bg-white/90 py-3 overflow-hidden">
          <div className="animate-marquee gap-8 text-xs font-mono-tabular text-[#4A4944]">
            {[
              "NASHIK → KERALA · AGRO ARBITRAGE",
              "SURAT → BANGLADESH · TEXTILE EXPORTS",
              "ERODE → GERMANY · SPICE COMPLIANCE",
              "AHMEDABAD → UAE · INDUSTRIAL SUPPLY",
              "PUNE → NORTH AMERICA · ENGINEERING",
              "NASHIK → KERALA · AGRO ARBITRAGE",
              "SURAT → BANGLADESH · TEXTILE EXPORTS",
              "ERODE → GERMANY · SPICE COMPLIANCE",
              "AHMEDABAD → UAE · INDUSTRIAL SUPPLY",
              "PUNE → NORTH AMERICA · ENGINEERING",
            ].map((corridor, idx) => (
              <span key={`${corridor}-${idx}`} className="inline-flex items-center gap-3 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B81D1D]" />
                {corridor}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors Strip */}
      <section className="bg-white border-b border-[#E6E1D6] py-6 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 text-xs font-mono-tabular uppercase tracking-wider text-[#5C5B55]">
          <span className="font-semibold text-[#141413]">Sectors We Advise:</span>
          <span>Agriculture &amp; Horticulture</span>
          <span className="hidden sm:inline text-[#D8D2C5]">•</span>
          <span>Textiles &amp; Spinning</span>
          <span className="hidden sm:inline text-[#D8D2C5]">•</span>
          <span>Industrial Manufacturing</span>
          <span className="hidden sm:inline text-[#D8D2C5]">•</span>
          <span>Spices &amp; Food Processing</span>
          <span className="hidden sm:inline text-[#D8D2C5]">•</span>
          <span>Global Export Houses</span>
        </div>
      </section>

      {/* About Us */}
      <section
        id="about"
        className="py-20 px-4 sm:px-8 max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-12 items-center"
      >
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#B81D1D] font-semibold">
            About Gauri Corporation
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold">
            Bridging Ground-Level Trade Reality with Strategic Execution
          </h2>
          <p className="text-[#4A4944] leading-relaxed">
            Founded with a clear mission to modernize how Indian producers and
            manufacturers make market decisions,{" "}
            <strong className="text-[#141413]">Gauri Corporation</strong>{" "}
            combines deep sector expertise in agriculture and industrial trade
            with structured market research.
          </p>
          <p className="text-[#4A4944] leading-relaxed">
            We don&apos;t deliver generic slide decks. Every client engagement
            is anchored in real-world price spreads, buyer demand, export
            compliance, and actionable growth plans.
          </p>
        </div>

        <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
          {[
            {
              title: "Our Mission",
              text: "Equip every Indian manufacturer and agri-enterprise with institutional-grade market clarity.",
            },
            {
              title: "Our Vision",
              text: "Become India's most trusted growth partner for domestic scale and global export leadership.",
            },
            {
              title: "Sector Depth",
              text: "Hands-on experience across APMC commodities, spices, textiles, metals, and industrial goods.",
            },
            {
              title: "Client-First Ethics",
              text: "Confidentiality, measurable ROI, and long-term advisory partnerships.",
            },
          ].map((card) => (
            <div
              key={card.title}
              className="bg-white p-6 rounded-2xl border border-[#E6E1D6]"
            >
              <h3 className="font-display text-lg font-semibold text-[#141413]">
                {card.title}
              </h3>
              <p className="text-sm text-[#5C5B55] mt-2 leading-relaxed">
                {card.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership / Owner Info */}
      <section
        id="leadership"
        className="bg-white border-y border-[#E6E1D6] py-20 px-4 sm:px-8"
      >
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-4">
            <div className="aspect-[4/5] rounded-2xl bg-[#FAF9F5] border border-[#E6E1D6] flex flex-col items-center justify-center p-8 text-center">
              <div className="w-24 h-24 rounded-full bg-[#121417] text-white flex items-center justify-center mb-4">
                <Users className="w-10 h-10 text-[#D98A00]" />
              </div>
              <p className="font-display text-xl font-semibold">
                Founder &amp; Managing Director
              </p>
              <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#B81D1D] mt-1">
                Gauri Corporation
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-5">
            <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#146C2E] font-semibold">
              Leadership &amp; Vision
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold">
              Guided by Hands-On Trade &amp; Industry Experience
            </h2>
            <div className="p-6 rounded-2xl bg-[#FAF9F5] border border-[#E6E1D6] relative">
              <Quote className="w-6 h-6 text-[#D98A00] mb-3" />
              <p className="text-base text-[#2E2D2A] italic leading-relaxed">
                &ldquo;Indian producers and manufacturers rarely lack quality—they
                lack timely visibility into where demand and margins actually
                exist. At Gauri Corporation, our commitment is to turn that
                visibility into measurable business growth.&rdquo;
              </p>
            </div>
            <ul className="grid sm:grid-cols-2 gap-3 text-sm text-[#3D3C38] pt-2">
              {[
                "10+ years in domestic & export trade advisory",
                "Direct network across Indian industrial & APMC hubs",
                "Specialized in MSME & mid-market scale-up",
                "End-to-end compliance & buyer-corridor guidance",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#146C2E] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Services */}
      <section
        id="services"
        className="py-20 px-4 sm:px-8 max-w-7xl mx-auto w-full"
      >
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#B81D1D] font-semibold">
            What We Do
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold mt-2">
            Consultancy Services Tailored for Growth
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((s) => (
            <div
              key={s.title}
              className="bg-white p-6 rounded-2xl border border-[#E6E1D6] hover:border-[#B81D1D]/40 transition-all"
            >
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center mb-5 ${s.accent}`}
              >
                <s.icon className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-semibold">{s.title}</h3>
              <p className="text-sm text-[#5C5B55] mt-2 leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Portfolio / Case Studies */}
      <section
        id="portfolio"
        className="bg-[#121417] text-white py-20 px-4 sm:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#D98A00] font-semibold">
              Client Portfolio
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold mt-2">
              Selected Advisory Outcomes
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {PORTFOLIO_CASES.map((c) => (
              <div
                key={c.client}
                className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 flex flex-col justify-between gap-5"
              >
                <div>
                  <span className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#D98A00]">
                    {c.sector}
                  </span>
                  <h3 className="font-display text-xl font-semibold mt-2">
                    {c.client}
                  </h3>
                  <p className="text-sm text-stone-300 mt-3 leading-relaxed">
                    {c.summary}
                  </p>
                </div>
                <div className="pt-4 border-t border-white/10">
                  <span className="font-mono-tabular text-sm font-bold text-[#4ADE80]">
                    {c.outcome}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-20 px-4 sm:px-8 max-w-7xl mx-auto w-full"
      >
        <div className="bg-white rounded-2xl border border-[#E6E1D6] p-8 sm:p-12 grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#B81D1D] font-semibold">
              Get In Touch
            </p>
            <h2 className="font-display text-3xl font-semibold">
              Partner with Gauri Corporation
            </h2>
            <p className="text-sm text-[#5C5B55] leading-relaxed">
              Whether you are looking to expand your agricultural produce across
              Indian states or scale manufactured exports globally, our advisory
              team is ready to help.
            </p>

            <div className="space-y-3 pt-3 text-sm text-[#2E2D2A]">
              <p className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#B81D1D]" />
                Maharashtra, India (Serving Pan-India &amp; Global Clients)
              </p>
              <p className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#D98A00]" />
                contact@gauricorp.in
              </p>
              <p className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#146C2E]" />
                +91 98230 00000
              </p>
            </div>
          </div>

          <div className="bg-[#FAF9F5] p-6 rounded-xl border border-[#E6E1D6] space-y-4">
            <h3 className="font-display text-lg font-semibold">
              Request a Business Consultation
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Your Name"
                className="px-3.5 py-2.5 rounded-lg border border-[#D8D2C5] bg-white text-sm"
              />
              <input
                type="text"
                placeholder="Company Name"
                className="px-3.5 py-2.5 rounded-lg border border-[#D8D2C5] bg-white text-sm"
              />
            </div>
            <input
              type="email"
              placeholder="Work Email"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8D2C5] bg-white text-sm"
            />
            <textarea
              rows={3}
              placeholder="Tell us about your product, sector, and growth goals..."
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8D2C5] bg-white text-sm"
            />
            <a
              href="mailto:contact@gauricorp.in?subject=Consultation%20Request%20-%20Gauri%20Corporation"
              className="inline-flex items-center justify-center w-full gap-2 bg-[#B81D1D] hover:bg-[#991515] text-white font-semibold py-3 rounded-lg text-sm transition-all"
            >
              Send Inquiry
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#121417] text-stone-300 py-10 px-4 sm:px-8 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <Image
              src="/logo.png"
              alt="Gauri Corporation"
              width={110}
              height={38}
              unoptimized
              className="h-10 w-auto object-contain"
            />
            <div>
              <p className="font-display text-white font-semibold">
                Gauri Corporation
              </p>
              <p className="text-xs text-stone-400">
                Strategic Trade, Market &amp; Business Growth Consultancy
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6 text-xs text-stone-400">
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#services" className="hover:text-white transition-colors">
              Services
            </a>
            <a href="#portfolio" className="hover:text-white transition-colors">
              Portfolio
            </a>
            <Link href="/login" className="hover:text-white transition-colors">
              Consultant Portal
            </Link>
            <span>© 2026 Gauri Corporation</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
