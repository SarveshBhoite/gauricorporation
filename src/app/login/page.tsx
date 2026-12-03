"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Lock, Mail } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("consultant@gauricorp.in");
  const [password, setPassword] = useState("Gauri@2026!");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        setError(data.error || "Invalid credentials");
        setLoading(false);
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] flex flex-col justify-center items-center px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-2xl border border-[#E6E1D6] shadow-xl p-8">
        <div className="flex flex-col items-center text-center mb-8">
          <Link href="/">
            <Image
              src="/logo.png"
              alt="Gauri Corporation"
              width={160}
              height={56}
              className="h-14 w-auto object-contain mb-4"
              priority
            />
          </Link>
          <h1 className="font-display text-2xl font-semibold text-[#141413]">
            Consultant Terminal Sign In
          </h1>
          <p className="text-sm text-[#5C5B55] mt-1">
            Access client dossiers, market intelligence &amp; AI growth reports
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A4944] mb-1.5">
              Consultant Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#78756E] absolute left-3.5 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#D8D2C5] bg-[#FAF9F5] text-sm focus:outline-none focus:ring-2 focus:ring-[#B81D1D]/30 focus:border-[#B81D1D]"
                placeholder="consultant@gauricorp.in"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A4944] mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#78756E] absolute left-3.5 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#D8D2C5] bg-[#FAF9F5] text-sm focus:outline-none focus:ring-2 focus:ring-[#B81D1D]/30 focus:border-[#B81D1D]"
              />
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-[#B81D1D]/10 border border-[#B81D1D]/30 text-xs text-[#B81D1D] font-medium">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-[#B81D1D] hover:bg-[#991515] disabled:opacity-60 text-white font-semibold py-3 rounded-lg transition-all shadow-sm"
          >
            {loading ? "Authenticating..." : "Enter Consultancy Dashboard"}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-[#E6E1D6] text-center text-xs text-[#6B6860]">
          Default credentials pre-filled for local evaluation. Configure{" "}
          <code className="font-mono-tabular bg-[#FAF9F5] px-1.5 py-0.5 rounded">
            ADMIN_EMAIL
          </code>{" "}
          &amp;{" "}
          <code className="font-mono-tabular bg-[#FAF9F5] px-1.5 py-0.5 rounded">
            ADMIN_PASSWORD
          </code>{" "}
          in <code className="font-mono-tabular">.env</code>.
        </div>
      </div>
    </div>
  );
}
