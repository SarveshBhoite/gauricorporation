import { NextResponse } from "next/server";
import { z } from "zod";
import { generateMultiAIConsensusReport } from "@/lib/ai/consensus-engine";
import { analyzeProductMarket } from "@/lib/market-data";
import {
  listClients,
  listGrowthReports,
  listProductAnalyses,
  listQuestionnaireResponses,
  saveGrowthReport,
  saveProductAnalysis,
} from "@/lib/store";

const reportRequestSchema = z.object({
  clientId: z.string().min(1),
  productName: z.string().min(2),
  dataSourceMode: z.enum(["API", "AI_CONSENSUS", "HYBRID"]).default("HYBRID"),
  questionnaireId: z.string().optional(),
  models: z
    .array(z.enum(["openai", "gemini", "claude"]))
    .min(1)
    .default(["openai", "gemini", "claude"]),
  title: z.string().optional(),
  attachmentUrls: z.array(z.string()).default([]),
});

export async function GET() {
  const reports = await listGrowthReports();
  return NextResponse.json({ reports });
}

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = reportRequestSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid report generation parameters" },
        { status: 400 }
      );
    }

    const [clients, responses, existingAnalyses] = await Promise.all([
      listClients(),
      listQuestionnaireResponses(),
      listProductAnalyses(),
    ]);

    const client = clients.find((c) => c.id === parsed.data.clientId);
    if (!client) {
      return NextResponse.json({ error: "Client not found" }, { status: 404 });
    }

    let productAnalysis = existingAnalyses.find(
      (a) =>
        a.productName.toLowerCase() ===
          parsed.data.productName.trim().toLowerCase() &&
        a.dataSourceMode === parsed.data.dataSourceMode
    );

    if (!productAnalysis) {
      const fresh = await analyzeProductMarket(
        parsed.data.productName,
        parsed.data.dataSourceMode
      );
      productAnalysis = await saveProductAnalysis(fresh);
    }

    const qResponse = parsed.data.questionnaireId
      ? responses.find((r) => r.id === parsed.data.questionnaireId)
      : responses.find((r) => r.clientId === client.id);

    const consensus = await generateMultiAIConsensusReport({
      client,
      product: productAnalysis,
      questionnaireAnswers: qResponse?.answers ?? {},
      selectedModels: parsed.data.models,
    });

    const report = await saveGrowthReport({
      title:
        parsed.data.title?.trim() ||
        `${client.companyName} — ${productAnalysis.productName} Market & Growth Strategy`,
      clientId: client.id,
      clientName: client.companyName,
      clientSector: client.sector,
      productAnalysisId: productAnalysis.id,
      productName: productAnalysis.productName,
      questionnaireId: qResponse?.id,
      status: "COMPLETED",
      modelsUsed: consensus.modelBreakdown.map((m) => m.modelLabel),
      consensusReport: consensus,
      confidenceScore: consensus.averagedConfidenceScore,
      attachmentUrls: parsed.data.attachmentUrls,
    });

    return NextResponse.json({ report }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to generate Multi-AI consensus report" },
      { status: 500 }
    );
  }
}
