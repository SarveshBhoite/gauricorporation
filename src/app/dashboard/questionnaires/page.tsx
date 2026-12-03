"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, ClipboardList } from "lucide-react";
import type {
  ClientDTO,
  QuestionnaireResponseDTO,
  QuestionnaireTemplateDTO,
} from "@/types/domain";

export default function QuestionnairesPage() {
  const [clients, setClients] = useState<ClientDTO[]>([]);
  const [templates, setTemplates] = useState<QuestionnaireTemplateDTO[]>([]);
  const [responses, setResponses] = useState<QuestionnaireResponseDTO[]>([]);

  const [selectedClientId, setSelectedClientId] = useState("");
  const [selectedTemplateId, setSelectedTemplateId] = useState("");
  const [answers, setAnswers] = useState<Record<string, string | number>>({});
  const [submitting, setSubmitting] = useState(false);
  const [savedBanner, setSavedBanner] = useState(false);

  async function loadAll() {
    const [cRes, qRes] = await Promise.all([
      fetch("/api/clients"),
      fetch("/api/questionnaires"),
    ]);
    const cData = (await cRes.json()) as { clients: ClientDTO[] };
    const qData = (await qRes.json()) as {
      templates: QuestionnaireTemplateDTO[];
      responses: QuestionnaireResponseDTO[];
    };
    setClients(cData.clients || []);
    setTemplates(qData.templates || []);
    setResponses(qData.responses || []);

    if (cData.clients?.[0] && !selectedClientId) {
      setSelectedClientId(cData.clients[0].id);
    }
    if (qData.templates?.[0] && !selectedTemplateId) {
      setSelectedTemplateId(qData.templates[0].id);
    }
  }

  useEffect(() => {
    void loadAll();
  }, []);

  const activeTemplate = templates.find((t) => t.id === selectedTemplateId);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedClientId || !selectedTemplateId) return;
    setSubmitting(true);
    setSavedBanner(false);
    try {
      const res = await fetch("/api/questionnaires", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientId: selectedClientId,
          templateId: selectedTemplateId,
          answers,
          submittedBy: "Senior Consultant",
        }),
      });
      if (res.ok) {
        setAnswers({});
        setSavedBanner(true);
        await loadAll();
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#146C2E] font-semibold">
          Client Discovery &amp; Diagnostics
        </p>
        <h1 className="font-display text-3xl font-semibold mt-1">
          Sector Questionnaires
        </h1>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-white p-6 rounded-2xl border border-[#E6E1D6] space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-[#5C5B55] mb-1.5">
                Select Client
              </label>
              <select
                value={selectedClientId}
                onChange={(e) => setSelectedClientId(e.target.value)}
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
                Questionnaire Template
              </label>
              <select
                value={selectedTemplateId}
                onChange={(e) => {
                  setSelectedTemplateId(e.target.value);
                  setAnswers({});
                }}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8D2C5] bg-[#FAF9F5] text-sm"
              >
                {templates.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {activeTemplate && (
            <div className="space-y-4 pt-3 border-t border-[#EFECE4]">
              <p className="text-xs text-[#5C5B55]">
                {activeTemplate.description}
              </p>

              {activeTemplate.questions.map((q) => (
                <div key={q.id}>
                  <label className="block text-xs font-semibold text-[#141413] mb-1.5">
                    {q.label}
                  </label>
                  {q.type === "select" ? (
                    <select
                      value={String(answers[q.id] ?? "")}
                      onChange={(e) =>
                        setAnswers((prev) => ({
                          ...prev,
                          [q.id]: e.target.value,
                        }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8D2C5] bg-[#FAF9F5] text-sm"
                    >
                      <option value="">Select an option...</option>
                      {q.options?.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  ) : q.type === "textarea" ? (
                    <textarea
                      rows={3}
                      value={String(answers[q.id] ?? "")}
                      onChange={(e) =>
                        setAnswers((prev) => ({
                          ...prev,
                          [q.id]: e.target.value,
                        }))
                      }
                      placeholder={q.placeholder}
                      className="w-full px-3.5 py-2 rounded-lg border border-[#D8D2C5] bg-[#FAF9F5] text-sm"
                    />
                  ) : (
                    <input
                      type={q.type}
                      required={q.required}
                      value={answers[q.id] ?? ""}
                      onChange={(e) =>
                        setAnswers((prev) => ({
                          ...prev,
                          [q.id]:
                            q.type === "number"
                              ? Number(e.target.value)
                              : e.target.value,
                        }))
                      }
                      placeholder={q.placeholder}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8D2C5] bg-[#FAF9F5] text-sm"
                    />
                  )}
                </div>
              ))}
            </div>
          )}

          {savedBanner && (
            <div className="p-3 rounded-lg bg-[#146C2E]/10 border border-[#146C2E]/30 text-xs text-[#146C2E] font-medium flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Questionnaire logged. Ready for Multi-AI Growth Report generation.
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="bg-[#B81D1D] hover:bg-[#991515] text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition-all"
          >
            {submitting ? "Saving Diagnostic..." : "Submit Client Questionnaire"}
          </button>
        </form>

        {/* Submitted History */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-[#E6E1D6] space-y-4">
          <div className="flex items-center gap-2">
            <ClipboardList className="w-4 h-4 text-[#D98A00]" />
            <h2 className="font-display text-lg font-semibold">
              Logged Diagnostics ({responses.length})
            </h2>
          </div>

          <div className="space-y-3">
            {responses.map((r) => (
              <div
                key={r.id}
                className="p-4 rounded-xl bg-[#FAF9F5] border border-[#E6E1D6] space-y-2"
              >
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-sm text-[#141413]">
                    {r.clientName || r.clientId}
                  </p>
                  <span className="text-[10px] font-mono-tabular text-[#6B6860]">
                    {new Date(r.createdAt).toLocaleDateString("en-IN")}
                  </span>
                </div>
                <p className="text-xs text-[#5C5B55]">{r.templateTitle}</p>
                <div className="text-xs text-[#2E2D2A] bg-white p-2.5 rounded border border-[#EFECE4] font-mono-tabular">
                  {Object.entries(r.answers)
                    .slice(0, 3)
                    .map(([k, v]) => `${k}: ${v}`)
                    .join(" · ")}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
