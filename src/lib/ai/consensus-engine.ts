import type {
  AIModelAnalysis,
  ClientDTO,
  ConsensusReportPayload,
  ProductIntelligenceResult,
} from "@/types/domain";

interface ReportInputContext {
  client: ClientDTO;
  product: ProductIntelligenceResult;
  questionnaireAnswers: Record<string, string | number>;
  selectedModels: Array<"openai" | "gemini" | "claude">;
}

function buildSystemPrompt(ctx: ReportInputContext): string {
  return `You are a senior trade & business growth strategist at Gauri Corporation (India).
Analyze the client profile, questionnaire answers, and market price/export data to produce a JSON object matching this exact schema:
{
  "executiveSummary": "string (3-4 sentences)",
  "projectedMarginPct": number (between 8 and 55),
  "recommendedStates": ["State 1", "State 2", "State 3"],
  "recommendedCountries": ["Country 1", "Country 2", "Country 3"],
  "pricingStrategy": "string (2-3 sentences)",
  "growthRoadmap": ["Step 1", "Step 2", "Step 3", "Step 4"],
  "risksAndMitigations": ["Risk 1 + mitigation", "Risk 2 + mitigation"],
  "confidenceScore": number (between 70 and 98)
}

Client: ${ctx.client.companyName} (${ctx.client.sector}, ${ctx.client.locationCity}, ${ctx.client.locationState})
Revenue: ${ctx.client.annualRevenue || "Not specified"}
Product: ${ctx.product.productName} (HS ${ctx.product.hsCode}, Avg Domestic ₹${ctx.product.domesticAvgPrice}, Avg Export $${ctx.product.exportAvgPriceUsd}/MT)
Top States: ${ctx.product.statePrices.slice(0, 4).map((s) => `${s.state}: ₹${s.modalPriceInr}`).join(", ")}
Top Export Markets: ${ctx.product.countryTrade.filter((c) => c.tradeType === "EXPORT").slice(0, 4).map((c) => `${c.country}: $${c.fobPriceUsdPerMt}/MT`).join(", ")}
Questionnaire Responses: ${JSON.stringify(ctx.questionnaireAnswers)}
Return ONLY valid JSON.`;
}

async function queryOpenAI(prompt: string): Promise<AIModelAnalysis | null> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;

  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: "Return strictly valid JSON." },
          { role: "user", content: prompt },
        ],
        temperature: 0.35,
      }),
      signal: AbortSignal.timeout(20000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const raw = data.choices?.[0]?.message?.content;
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AIModelAnalysis>;
    return {
      modelId: "gpt-4o-mini",
      modelLabel: "OpenAI GPT-4o",
      provider: "OpenAI",
      isSimulated: false,
      executiveSummary: parsed.executiveSummary ?? "",
      projectedMarginPct: Number(parsed.projectedMarginPct ?? 24),
      recommendedStates: parsed.recommendedStates ?? [],
      recommendedCountries: parsed.recommendedCountries ?? [],
      pricingStrategy: parsed.pricingStrategy ?? "",
      growthRoadmap: parsed.growthRoadmap ?? [],
      risksAndMitigations: parsed.risksAndMitigations ?? [],
      confidenceScore: Number(parsed.confidenceScore ?? 88),
    };
  } catch {
    return null;
  }
}

async function queryGemini(prompt: string): Promise<AIModelAnalysis | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
        apiKey
      )}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: "application/json",
            temperature: 0.35,
          },
        }),
        signal: AbortSignal.timeout(20000),
      }
    );
    if (!res.ok) return null;
    const data = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const raw = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AIModelAnalysis>;
    return {
      modelId: "gemini-2.5-flash",
      modelLabel: "Google Gemini 2.5",
      provider: "Google Gemini",
      isSimulated: false,
      executiveSummary: parsed.executiveSummary ?? "",
      projectedMarginPct: Number(parsed.projectedMarginPct ?? 26),
      recommendedStates: parsed.recommendedStates ?? [],
      recommendedCountries: parsed.recommendedCountries ?? [],
      pricingStrategy: parsed.pricingStrategy ?? "",
      growthRoadmap: parsed.growthRoadmap ?? [],
      risksAndMitigations: parsed.risksAndMitigations ?? [],
      confidenceScore: Number(parsed.confidenceScore ?? 90),
    };
  } catch {
    return null;
  }
}

async function queryClaude(prompt: string): Promise<AIModelAnalysis | null> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return null;

  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-3-5-sonnet-latest",
        max_tokens: 1200,
        messages: [{ role: "user", content: prompt }],
      }),
      signal: AbortSignal.timeout(20000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      content?: Array<{ text?: string }>;
    };
    const raw = data.content?.[0]?.text;
    if (!raw) return null;
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    const parsed = JSON.parse(jsonMatch ? jsonMatch[0] : raw) as Partial<AIModelAnalysis>;
    return {
      modelId: "claude-3-5-sonnet",
      modelLabel: "Anthropic Claude 3.5",
      provider: "Anthropic Claude",
      isSimulated: false,
      executiveSummary: parsed.executiveSummary ?? "",
      projectedMarginPct: Number(parsed.projectedMarginPct ?? 25),
      recommendedStates: parsed.recommendedStates ?? [],
      recommendedCountries: parsed.recommendedCountries ?? [],
      pricingStrategy: parsed.pricingStrategy ?? "",
      growthRoadmap: parsed.growthRoadmap ?? [],
      risksAndMitigations: parsed.risksAndMitigations ?? [],
      confidenceScore: Number(parsed.confidenceScore ?? 89),
    };
  } catch {
    return null;
  }
}

function buildSimulatedModelOutput(
  provider: "openai" | "gemini" | "claude",
  ctx: ReportInputContext
): AIModelAnalysis {
  const sortedStates = [...ctx.product.statePrices].sort(
    (a, b) => b.modalPriceInr - a.modalPriceInr
  );
  const sortedExports = [...ctx.product.countryTrade]
    .filter((c) => c.tradeType === "EXPORT")
    .sort((a, b) => b.marginOpportunityPct - a.marginOpportunityPct);

  const topStates = sortedStates.slice(0, 3).map((s) => s.state);
  const topCountries = sortedExports.slice(0, 3).map((c) => c.country);
  const baseMargin =
    sortedExports[0]?.marginOpportunityPct ?? 26;

  if (provider === "openai") {
    return {
      modelId: "gpt-4o-mini",
      modelLabel: "OpenAI GPT-4o",
      provider: "OpenAI",
      isSimulated: true,
      executiveSummary: `${ctx.client.companyName} can capture strong domestic price arbitrage in ${topStates.join(", ")} while scaling B2B export contracts for ${ctx.product.productName} into ${topCountries[0] ?? "UAE"} and ${topCountries[1] ?? "Malaysia"}. Direct-to-buyer contracting reduces intermediary leakage by 6–9%.`,
      projectedMarginPct: Math.max(12, baseMargin - 2),
      recommendedStates: topStates,
      recommendedCountries: topCountries,
      pricingStrategy: `Anchor domestic wholesale pricing near ₹${sortedStates[0]?.modalPriceInr ?? ctx.product.domesticMaxPrice} in deficit corridors, and quote export FOB at $${ctx.product.exportAvgPriceUsd}/MT with tiered volume rebates.`,
      growthRoadmap: [
        `Lock direct sourcing contracts near ${sortedStates[sortedStates.length - 1]?.mandiOrHub ?? "primary surplus hubs"}`,
        `Obtain APEDA / ISO export grading & packaging certification`,
        `Onboard 3 institutional buyers in ${topCountries[0] ?? "UAE"} via trade-finance LC terms`,
        `Launch branded B2B fulfillment into ${topStates[0] ?? "high-deficit states"}`,
      ],
      risksAndMitigations: [
        "Export duty / MEP policy shifts — mitigate by balancing 55% domestic interstate & 45% export mix.",
        "Working capital lock-up — use ECGC export credit cover & 30% advance / LC at sight.",
      ],
      confidenceScore: 87,
    };
  }

  if (provider === "gemini") {
    return {
      modelId: "gemini-2.5-flash",
      modelLabel: "Google Gemini 2.5",
      provider: "Google Gemini",
      isSimulated: true,
      executiveSummary: `Demand momentum for ${ctx.product.productName} (${ctx.product.yoyGrowthPct}% YoY) favors ${ctx.client.companyName} shifting from spot trading to grade-standardized interstate and GCC/ASEAN exports. ${topCountries[0] ?? "UAE"} and ${topStates[0] ?? "Kerala"} show the highest net realization.`,
      projectedMarginPct: Math.min(52, baseMargin + 2),
      recommendedStates: topStates,
      recommendedCountries: topCountries,
      pricingStrategy: `Adopt dynamic corridor pricing: maintain +12% premium for sorted/graded lots in ${topStates[0] ?? "metro markets"} and hedge FX on USD-denominated export contracts.`,
      growthRoadmap: [
        `Establish quality grading & moisture/spec lab check at ${ctx.client.locationCity || "plant"}`,
        `Target ${topStates.slice(0, 2).join(" & ")} wholesale distributors with 15-day credit cycles`,
        `Leverage India-UAE CEPA / ASEAN FTA zero-tariff corridors for ${topCountries.slice(0, 2).join(" & ")}`,
        `Digitize inventory & price-alert triggers when spread exceeds 18%`,
      ],
      risksAndMitigations: [
        "Freight & cold-chain spoilage — deploy pre-booked container slots from Mundra/Nhava Sheva.",
        "Price volatility during harvest peaks — stagger 40% inventory via forward contracts.",
      ],
      confidenceScore: 91,
    };
  }

  return {
    modelId: "claude-3-5-sonnet",
    modelLabel: "Anthropic Claude 3.5",
    provider: "Anthropic Claude",
    isSimulated: true,
    executiveSummary: `For ${ctx.client.companyName}, sustainable margin expansion in ${ctx.product.productName} comes from pairing surplus-state procurement with compliance-ready export lots. Prioritizing ${topCountries[0] ?? "UAE"} and ${topCountries[2] ?? "Germany"} builds defensible repeat buyers.`,
    projectedMarginPct: baseMargin,
    recommendedStates: topStates,
    recommendedCountries: topCountries,
    pricingStrategy: `Bundle value-added packaging and guaranteed spec consistency to justify top-quartile pricing (₹${ctx.product.domesticMaxPrice} domestic / $${sortedExports[0]?.fobPriceUsdPerMt ?? ctx.product.exportAvgPriceUsd} FOB).`,
    growthRoadmap: [
      `Audit unit economics & logistics cost per MT from ${ctx.client.locationState || "origin"} to port`,
      `Pilot 20–40 MT trial shipments to ${topCountries[0] ?? "target export hub"}`,
      `Build direct retail/institutional accounts in ${topStates[0] ?? "tier-1 deficit states"}`,
      `Reinvest 25% of Year-1 export surplus into automated sorting/capacity`,
    ],
    risksAndMitigations: [
      "Compliance rejection at destination port — enforce pre-shipment SGS/intertek lab testing.",
      "Single-market concentration — cap any single export country at 35% of volume.",
    ],
    confidenceScore: 89,
  };
}

export async function generateMultiAIConsensusReport(
  ctx: ReportInputContext
): Promise<ConsensusReportPayload> {
  const prompt = buildSystemPrompt(ctx);

  const tasks: Array<Promise<AIModelAnalysis | null>> = [];
  if (ctx.selectedModels.includes("openai")) tasks.push(queryOpenAI(prompt));
  if (ctx.selectedModels.includes("gemini")) tasks.push(queryGemini(prompt));
  if (ctx.selectedModels.includes("claude")) tasks.push(queryClaude(prompt));

  const settled = await Promise.allSettled(tasks);
  const breakdown: AIModelAnalysis[] = [];

  ctx.selectedModels.forEach((provider, idx) => {
    const res = settled[idx];
    if (res && res.status === "fulfilled" && res.value) {
      breakdown.push(res.value);
    } else {
      breakdown.push(buildSimulatedModelOutput(provider, ctx));
    }
  });

  if (breakdown.length === 0) {
    breakdown.push(buildSimulatedModelOutput("gemini", ctx));
  }

  const avgMargin = Number(
    (
      breakdown.reduce((sum, m) => sum + m.projectedMarginPct, 0) /
      breakdown.length
    ).toFixed(1)
  );
  const avgConfidence = Math.round(
    breakdown.reduce((sum, m) => sum + m.confidenceScore, 0) / breakdown.length
  );

  const margins = breakdown.map((b) => b.projectedMarginPct);
  const spread = Math.max(...margins) - Math.min(...margins);
  const modelAgreementScore = Math.max(72, Math.min(98, Math.round(100 - spread * 2.2)));

  const sortedStates = [...ctx.product.statePrices].sort(
    (a, b) => b.modalPriceInr - a.modalPriceInr
  );
  const sortedExports = [...ctx.product.countryTrade]
    .filter((c) => c.tradeType === "EXPORT")
    .sort((a, b) => b.marginOpportunityPct - a.marginOpportunityPct);

  const ninetyDayActionPlan = Array.from(
    new Set(breakdown.flatMap((b) => b.growthRoadmap.slice(0, 2)))
  ).slice(0, 4);

  const oneYearGrowthPlan = [
    `Scale monthly throughput of ${ctx.product.productName} by 2.2x across ${sortedStates.slice(0, 2).map((s) => s.state).join(" & ")}`,
    `Establish recurring quarterly export contracts with 4+ buyers in ${sortedExports.slice(0, 2).map((c) => c.country).join(" and ")}`,
    `Achieve ${avgMargin}% blended gross margin through grade standardization and direct B2B fulfillment`,
    `Implement automated price-arbitrage monitoring via Gauri Corporation Market Intelligence`,
  ];

  return {
    executiveSummary: `Consensus Synthesis across ${breakdown.length} AI models (${breakdown.map((b) => b.modelLabel).join(", ")}): ${ctx.client.companyName} has a high-conviction opportunity in ${ctx.product.productName} (HS ${ctx.product.hsCode}), with an averaged projected gross margin of ${avgMargin}% and ${modelAgreementScore}% inter-model agreement. Combining domestic deficit-state distribution (${sortedStates.slice(0, 2).map((s) => s.state).join(", ")}) with high-margin exports to ${sortedExports.slice(0, 2).map((c) => c.country).join(", ")} maximizes realization while hedging policy risk.`,
    averagedProjectedMarginPct: avgMargin,
    averagedConfidenceScore: avgConfidence,
    modelAgreementScore,
    topDomesticStates: sortedStates.slice(0, 3).map((s) => ({
      state: s.state,
      rationale: `${s.mandiOrHub} shows ${s.supplyStatus.toLowerCase()} supply with ${s.demandScore}/100 demand index (+${s.yoyChangePct}% YoY).`,
      targetPriceInr: s.modalPriceInr,
    })),
    topExportDestinations: sortedExports.slice(0, 3).map((c) => ({
      country: c.country,
      rationale: `${c.region} · Tariff ${c.tariffPct}% · ${c.complianceNotes}`,
      targetFobUsdPerMt: c.fobPriceUsdPerMt,
      estimatedMarginPct: c.marginOpportunityPct,
    })),
    pricingAndArbitrageStrategy: breakdown.map((b) => b.pricingStrategy).join(" "),
    ninetyDayActionPlan,
    oneYearGrowthPlan,
    riskMatrix: [
      {
        risk: "Domestic & Export Price Volatility",
        severity: "High",
        mitigation: "Split allocation 55% domestic interstate / 45% contracted exports with forward price locks.",
      },
      {
        risk: "Export Quality & Phytosanitary / ISO Rejection",
        severity: "Medium",
        mitigation: "Mandatory pre-shipment third-party lab certification & moisture/grade standardization.",
      },
      {
        risk: "Working Capital & FX Fluctuation",
        severity: "Medium",
        mitigation: "Use Irrevocable LC at sight, ECGC credit insurance, and USD forward cover.",
      },
    ],
    modelBreakdown: breakdown,
  };
}
