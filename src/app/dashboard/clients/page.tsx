"use client";

import { useEffect, useState } from "react";
import { Building2, Plus, Upload, Users } from "lucide-react";
import type { ClientDTO, SectorType } from "@/types/domain";

const SECTORS: SectorType[] = [
  "AGRICULTURE",
  "MANUFACTURING",
  "TEXTILES",
  "CHEMICALS",
  "FMCG",
  "METALS_ENGINEERING",
  "OTHER",
];

export default function ClientsPage() {
  const [clients, setClients] = useState<ClientDTO[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [companyName, setCompanyName] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [sector, setSector] = useState<SectorType>("AGRICULTURE");
  const [locationCity, setLocationCity] = useState("");
  const [locationState, setLocationState] = useState("");
  const [productsInput, setProductsInput] = useState("");
  const [annualRevenue, setAnnualRevenue] = useState("");
  const [logoUrl, setLogoUrl] = useState("");

  async function loadClients() {
    const res = await fetch("/api/clients");
    const data = (await res.json()) as { clients: ClientDTO[] };
    setClients(data.clients || []);
  }

  useEffect(() => {
    void loadClients();
  }, []);

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const res = await fetch("/api/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fileData: reader.result,
            fileName: file.name,
            folder: "/gauri-corp/clients",
          }),
        });
        const data = (await res.json()) as { url?: string };
        if (data.url) setLogoUrl(data.url);
      } finally {
        setUploading(false);
      }
    };
    reader.readAsDataURL(file);
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/clients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyName,
          contactPerson,
          email,
          phone,
          sector,
          locationCity,
          locationState,
          primaryProducts: productsInput
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
          annualRevenue,
          targetMarkets: ["India", "UAE"],
          logoUrl: logoUrl || undefined,
        }),
      });
      if (res.ok) {
        setCompanyName("");
        setContactPerson("");
        setEmail("");
        setPhone("");
        setLocationCity("");
        setLocationState("");
        setProductsInput("");
        setAnnualRevenue("");
        setLogoUrl("");
        setShowForm(false);
        await loadClients();
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#B81D1D] font-semibold">
            Client Dossiers
          </p>
          <h1 className="font-display text-3xl font-semibold mt-1">
            Advisory Client Portfolio
          </h1>
        </div>

        <button
          onClick={() => setShowForm((v) => !v)}
          className="inline-flex items-center gap-2 bg-[#B81D1D] hover:bg-[#991515] text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-all"
        >
          <Plus className="w-4 h-4" />
          {showForm ? "Close Form" : "Add New Client"}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleCreate}
          className="bg-white p-6 rounded-2xl border border-[#E6E1D6] grid sm:grid-cols-2 gap-4"
        >
          <div>
            <label className="block text-xs font-semibold uppercase text-[#5C5B55] mb-1">
              Company Name *
            </label>
            <input
              required
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="w-full px-3.5 py-2 rounded-lg border border-[#D8D2C5] bg-[#FAF9F5] text-sm"
              placeholder="e.g., Deccan Agro Industries"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#5C5B55] mb-1">
              Contact Person *
            </label>
            <input
              required
              value={contactPerson}
              onChange={(e) => setContactPerson(e.target.value)}
              className="w-full px-3.5 py-2 rounded-lg border border-[#D8D2C5] bg-[#FAF9F5] text-sm"
              placeholder="e.g., Rajesh Kulkarni"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#5C5B55] mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2 rounded-lg border border-[#D8D2C5] bg-[#FAF9F5] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#5C5B55] mb-1">
              Sector
            </label>
            <select
              value={sector}
              onChange={(e) => setSector(e.target.value as SectorType)}
              className="w-full px-3.5 py-2 rounded-lg border border-[#D8D2C5] bg-[#FAF9F5] text-sm"
            >
              {SECTORS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#5C5B55] mb-1">
              City
            </label>
            <input
              value={locationCity}
              onChange={(e) => setLocationCity(e.target.value)}
              className="w-full px-3.5 py-2 rounded-lg border border-[#D8D2C5] bg-[#FAF9F5] text-sm"
              placeholder="Nashik"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#5C5B55] mb-1">
              State
            </label>
            <input
              value={locationState}
              onChange={(e) => setLocationState(e.target.value)}
              className="w-full px-3.5 py-2 rounded-lg border border-[#D8D2C5] bg-[#FAF9F5] text-sm"
              placeholder="Maharashtra"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#5C5B55] mb-1">
              Primary Products (comma separated)
            </label>
            <input
              value={productsInput}
              onChange={(e) => setProductsInput(e.target.value)}
              className="w-full px-3.5 py-2 rounded-lg border border-[#D8D2C5] bg-[#FAF9F5] text-sm"
              placeholder="Onion, Turmeric"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#5C5B55] mb-1">
              Annual Revenue
            </label>
            <input
              value={annualRevenue}
              onChange={(e) => setAnnualRevenue(e.target.value)}
              className="w-full px-3.5 py-2 rounded-lg border border-[#D8D2C5] bg-[#FAF9F5] text-sm"
              placeholder="₹15 Cr"
            />
          </div>

          <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#EFECE4]">
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#3D3C38] cursor-pointer px-3 py-2 rounded-lg border border-[#D8D2C5] bg-[#FAF9F5] hover:bg-[#EFECE4]">
              <Upload className="w-3.5 h-3.5" />
              {uploading
                ? "Uploading to ImageKit..."
                : logoUrl
                  ? "Client Logo Attached ✓"
                  : "Upload Client Logo (ImageKit)"}
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>

            <button
              type="submit"
              disabled={saving}
              className="bg-[#146C2E] hover:bg-[#115825] text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition-all"
            >
              {saving ? "Saving..." : "Save Client"}
            </button>
          </div>
        </form>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {clients.map((c) => (
          <div
            key={c.id}
            className="bg-white p-6 rounded-2xl border border-[#E6E1D6] flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FAF9F5] border border-[#E6E1D6] flex items-center justify-center text-[#B81D1D]">
                  <Building2 className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono-tabular px-2.5 py-1 rounded bg-[#FAF9F5] border border-[#E6E1D6] text-[#4A4944]">
                  {c.sector}
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold mt-4">
                {c.companyName}
              </h3>
              <p className="text-xs text-[#5C5B55] mt-0.5 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" />
                {c.contactPerson} · {c.locationCity}, {c.locationState}
              </p>

              <div className="flex flex-wrap gap-1.5 mt-4">
                {c.primaryProducts.map((p) => (
                  <span
                    key={p}
                    className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#146C2E]/10 text-[#146C2E] font-medium"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[#EFECE4] flex items-center justify-between text-xs text-[#6B6860] font-mono-tabular">
              <span>Rev: {c.annualRevenue || "—"}</span>
              <span>{c.email || c.phone || "No contact"}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
