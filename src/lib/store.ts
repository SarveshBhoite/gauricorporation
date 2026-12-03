import { isDatabaseConfigured, prisma } from "@/lib/prisma";
import type {
  ClientDTO,
  ConsensusReportPayload,
  GrowthReportDTO,
  ProductIntelligenceResult,
  QuestionnaireResponseDTO,
  QuestionnaireTemplateDTO,
  SectorType,
} from "@/types/domain";

const DEFAULT_TEMPLATES: QuestionnaireTemplateDTO[] = [
  {
    id: "tpl_agri_export",
    title: "Agriculture & Agro-Export Growth Assessment",
    sector: "AGRICULTURE",
    description:
      "Captures procurement capacity, grading/cold-chain readiness, target states, and export compliance.",
    isDefault: true,
    questions: [
      { id: "q1", label: "Primary Commodity / Crop", type: "text", required: true, placeholder: "e.g., Red Onion, Turmeric, Basmati Rice" },
      { id: "q2", label: "Monthly Supply Capacity (Metric Tons)", type: "number", required: true, placeholder: "e.g., 250" },
      { id: "q3", label: "Current Procurement Cost (INR / Quintal)", type: "number", required: true, placeholder: "e.g., 2100" },
      { id: "q4", label: "Cold Storage / Grading Infrastructure", type: "select", options: ["None (Spot Mandi)", "Basic Sorting & Grading", "Packhouse + Cold Chain", "APEDA / ISO Certified Facility"] },
      { id: "q5", label: "Primary Expansion Goal (Next 12 Months)", type: "select", options: ["Interstate Domestic Arbitrage", "Direct Middle East / ASEAN Exports", "EU / US High-Margin Compliance Exports", "Value-Added Processing (Powder/Dehydrated)"] },
      { id: "q6", label: "Key Operational Bottlenecks", type: "textarea", placeholder: "Describe working capital, logistics, or buyer discovery challenges..." },
    ],
  },
  {
    id: "tpl_mfg_scale",
    title: "Manufacturing & Industrial Market Expansion",
    sector: "MANUFACTURING",
    description:
      "Evaluates plant utilization, unit economics, B2B distributor network, and export readiness.",
    isDefault: true,
    questions: [
      { id: "q1", label: "Primary Manufactured Product / SKU", type: "text", required: true, placeholder: "e.g., Cotton Yarn 30s, Steel Fasteners, Corrugated Boxes" },
      { id: "q2", label: "Current Plant Utilization (%)", type: "number", required: true, placeholder: "e.g., 68" },
      { id: "q3", label: "Average Unit Margin (%)", type: "number", required: true, placeholder: "e.g., 14" },
      { id: "q4", label: "Quality & Export Certifications", type: "select", options: ["Domestic BIS Only", "ISO 9001:2015", "ISO + CE / OEKO-TEX / ASTM", "None Yet"] },
      { id: "q5", label: "Target Growth Channel", type: "select", options: ["Pan-India OEM & B2B Distributors", "Direct Export (UAE / US / EU)", "Government & Institutional Tenders", "Contract Manufacturing"] },
      { id: "q6", label: "Competitive Advantage & Notes", type: "textarea", placeholder: "Raw material proximity, tooling, lead time..." },
    ],
  },
];

// In-memory fallback store for instant preview before Neon DATABASE_URL is connected
const globalForStore = globalThis as unknown as {
  gauriMemStore?: {
    clients: ClientDTO[];
    analyses: ProductIntelligenceResult[];
    templates: QuestionnaireTemplateDTO[];
    responses: QuestionnaireResponseDTO[];
    reports: GrowthReportDTO[];
  };
};

function getMemStore() {
  if (!globalForStore.gauriMemStore) {
    globalForStore.gauriMemStore = {
      clients: [
        {
          id: "cli_nashik_agro",
          companyName: "Sahyadri Agro Exports Pvt Ltd",
          contactPerson: "Vikram Deshmukh",
          email: "vikram@sahyadriagro.in",
          phone: "+91 98230 44120",
          sector: "AGRICULTURE",
          locationState: "Maharashtra",
          locationCity: "Nashik",
          primaryProducts: ["Onion", "Pomegranate", "Grapes"],
          annualRevenue: "₹18.5 Cr",
          targetMarkets: ["UAE", "Malaysia", "Kerala", "West Bengal"],
          notes: "Looking to shift from Lasalgaon spot sales to direct UAE & Kerala institutional contracts.",
          createdAt: new Date(Date.now() - 86400000 * 6).toISOString(),
        },
        {
          id: "cli_surat_tex",
          companyName: "Narmada Precision Spinners",
          contactPerson: "Meera Patel",
          email: "meera@narmadaspinners.com",
          phone: "+91 98251 77890",
          sector: "TEXTILES",
          locationState: "Gujarat",
          locationCity: "Surat",
          primaryProducts: ["Cotton Yarn", "Combed Yarn 30s"],
          annualRevenue: "₹42 Cr",
          targetMarkets: ["Bangladesh", "Vietnam", "Tamil Nadu"],
          notes: "72% capacity utilized; wants export margin comparison across Bangladesh vs Portugal.",
          createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
        },
        {
          id: "cli_erode_spices",
          companyName: "Kaveri Heritage Spices",
          contactPerson: "Arvind Subramanian",
          email: "arvind@kaverispices.in",
          phone: "+91 94431 20911",
          sector: "AGRICULTURE",
          locationState: "Tamil Nadu",
          locationCity: "Erode",
          primaryProducts: ["Turmeric", "Black Pepper"],
          annualRevenue: "₹11.2 Cr",
          targetMarkets: ["United States", "Germany", "Japan"],
          notes: "High-curcumin (>3.8%) turmeric producer seeking EU/US compliance roadmap.",
          createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
        },
      ],
      analyses: [],
      templates: DEFAULT_TEMPLATES,
      responses: [
        {
          id: "resp_seed_1",
          clientId: "cli_nashik_agro",
          clientName: "Sahyadri Agro Exports Pvt Ltd",
          templateId: "tpl_agri_export",
          templateTitle: "Agriculture & Agro-Export Growth Assessment",
          answers: {
            q1: "Red Onion (Nashik 45mm+)",
            q2: 320,
            q3: 2150,
            q4: "Packhouse + Cold Chain",
            q5: "Direct Middle East / ASEAN Exports",
            q6: "High domestic price swings; seeking stable 45% export allocation.",
          },
          submittedBy: "Senior Consultant",
          createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
        },
      ],
      reports: [],
    };
  }
  return globalForStore.gauriMemStore;
}

export async function listClients(): Promise<ClientDTO[]> {
  if (isDatabaseConfigured()) {
    try {
      const rows = await prisma.client.findMany({ orderBy: { createdAt: "desc" } });
      return rows.map((r) => ({
        id: r.id,
        companyName: r.companyName,
        contactPerson: r.contactPerson,
        email: r.email ?? "",
        phone: r.phone ?? "",
        sector: r.sector as SectorType,
        locationState: r.locationState ?? "",
        locationCity: r.locationCity ?? "",
        primaryProducts: r.primaryProducts,
        annualRevenue: r.annualRevenue ?? "",
        targetMarkets: r.targetMarkets,
        logoUrl: r.logoUrl ?? undefined,
        notes: r.notes ?? undefined,
        createdAt: r.createdAt.toISOString(),
      }));
    } catch {
      return getMemStore().clients;
    }
  }
  return getMemStore().clients;
}

export async function createClient(
  input: Omit<ClientDTO, "id" | "createdAt">
): Promise<ClientDTO> {
  if (isDatabaseConfigured()) {
    try {
      const r = await prisma.client.create({
        data: {
          companyName: input.companyName,
          contactPerson: input.contactPerson,
          email: input.email || null,
          phone: input.phone || null,
          sector: input.sector,
          locationState: input.locationState || null,
          locationCity: input.locationCity || null,
          primaryProducts: input.primaryProducts,
          annualRevenue: input.annualRevenue || null,
          targetMarkets: input.targetMarkets,
          logoUrl: input.logoUrl || null,
          notes: input.notes || null,
        },
      });
      return {
        ...input,
        id: r.id,
        createdAt: r.createdAt.toISOString(),
      };
    } catch {
      // fall through to memory store if DB unreachable
    }
  }

  const created: ClientDTO = {
    ...input,
    id: `cli_${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  getMemStore().clients.unshift(created);
  return created;
}

export async function saveProductAnalysis(
  analysis: ProductIntelligenceResult
): Promise<ProductIntelligenceResult> {
  if (isDatabaseConfigured()) {
    try {
      const saved = await prisma.productAnalysis.create({
        data: {
          productName: analysis.productName,
          hsCode: analysis.hsCode,
          category: analysis.category,
          unit: analysis.unit,
          dataSourceMode: analysis.dataSourceMode,
          domesticAvgPrice: analysis.domesticAvgPrice,
          domesticMinPrice: analysis.domesticMinPrice,
          domesticMaxPrice: analysis.domesticMaxPrice,
          exportAvgPriceUsd: analysis.exportAvgPriceUsd,
          importAvgPriceUsd: analysis.importAvgPriceUsd,
          demandIndex: analysis.demandIndex,
          yoyGrowthPct: analysis.yoyGrowthPct,
          statePricesJson: analysis.statePrices as unknown as object,
          countryTradeJson: analysis.countryTrade as unknown as object,
          arbitrageSummary: analysis.arbitrageSummary,
          providerMetadata: analysis.providerMetadata as unknown as object,
        },
      });
      return { ...analysis, id: saved.id, createdAt: saved.createdAt.toISOString() };
    } catch {
      // fallback
    }
  }

  getMemStore().analyses.unshift(analysis);
  return analysis;
}

export async function listProductAnalyses(): Promise<ProductIntelligenceResult[]> {
  if (isDatabaseConfigured()) {
    try {
      const rows = await prisma.productAnalysis.findMany({
        orderBy: { createdAt: "desc" },
        take: 20,
      });
      return rows.map((r) => ({
        id: r.id,
        productName: r.productName,
        hsCode: r.hsCode ?? "N/A",
        category: r.category,
        unit: r.unit,
        dataSourceMode: r.dataSourceMode,
        domesticAvgPrice: r.domesticAvgPrice,
        domesticMinPrice: r.domesticMinPrice,
        domesticMaxPrice: r.domesticMaxPrice,
        exportAvgPriceUsd: r.exportAvgPriceUsd,
        importAvgPriceUsd: r.importAvgPriceUsd,
        demandIndex: r.demandIndex,
        yoyGrowthPct: r.yoyGrowthPct,
        statePrices: r.statePricesJson as unknown as ProductIntelligenceResult["statePrices"],
        countryTrade: r.countryTradeJson as unknown as ProductIntelligenceResult["countryTrade"],
        arbitrageSummary: r.arbitrageSummary ?? "",
        providerMetadata: (r.providerMetadata as ProductIntelligenceResult["providerMetadata"]) ?? {
          apiUsed: false,
          aiModelsUsed: [],
          isSimulatedApi: true,
          fetchedAt: r.createdAt.toISOString(),
        },
        createdAt: r.createdAt.toISOString(),
      }));
    } catch {
      return getMemStore().analyses;
    }
  }
  return getMemStore().analyses;
}

export async function listQuestionnaireTemplates(): Promise<QuestionnaireTemplateDTO[]> {
  if (isDatabaseConfigured()) {
    try {
      const rows = await prisma.questionnaireTemplate.findMany({
        orderBy: { createdAt: "asc" },
      });
      if (rows.length > 0) {
        return rows.map((r) => ({
          id: r.id,
          title: r.title,
          sector: r.sector as SectorType,
          description: r.description ?? "",
          questions: r.questions as unknown as QuestionnaireTemplateDTO["questions"],
          isDefault: r.isDefault,
        }));
      }
    } catch {
      return getMemStore().templates;
    }
  }
  return getMemStore().templates;
}

export async function listQuestionnaireResponses(): Promise<QuestionnaireResponseDTO[]> {
  if (isDatabaseConfigured()) {
    try {
      const rows = await prisma.questionnaireResponse.findMany({
        include: { client: true, template: true },
        orderBy: { createdAt: "desc" },
      });
      return rows.map((r) => ({
        id: r.id,
        clientId: r.clientId,
        clientName: r.client.companyName,
        templateId: r.templateId,
        templateTitle: r.template.title,
        answers: r.answers as Record<string, string | number>,
        submittedBy: r.submittedBy,
        createdAt: r.createdAt.toISOString(),
      }));
    } catch {
      return getMemStore().responses;
    }
  }
  return getMemStore().responses;
}

export async function createQuestionnaireResponse(
  input: Omit<QuestionnaireResponseDTO, "id" | "createdAt">
): Promise<QuestionnaireResponseDTO> {
  if (isDatabaseConfigured()) {
    try {
      const r = await prisma.questionnaireResponse.create({
        data: {
          clientId: input.clientId,
          templateId: input.templateId,
          answers: input.answers as unknown as object,
          submittedBy: input.submittedBy,
        },
        include: { client: true, template: true },
      });
      return {
        id: r.id,
        clientId: r.clientId,
        clientName: r.client.companyName,
        templateId: r.templateId,
        templateTitle: r.template.title,
        answers: r.answers as Record<string, string | number>,
        submittedBy: r.submittedBy,
        createdAt: r.createdAt.toISOString(),
      };
    } catch {
      // fallback
    }
  }

  const mem = getMemStore();
  const client = mem.clients.find((c) => c.id === input.clientId);
  const tpl = mem.templates.find((t) => t.id === input.templateId);
  const created: QuestionnaireResponseDTO = {
    ...input,
    id: `resp_${Date.now()}`,
    clientName: client?.companyName ?? input.clientName,
    templateTitle: tpl?.title ?? input.templateTitle,
    createdAt: new Date().toISOString(),
  };
  mem.responses.unshift(created);
  return created;
}

export async function listGrowthReports(): Promise<GrowthReportDTO[]> {
  if (isDatabaseConfigured()) {
    try {
      const rows = await prisma.growthReport.findMany({
        include: { client: true, productAnalysis: true },
        orderBy: { createdAt: "desc" },
      });
      return rows.map((r) => ({
        id: r.id,
        title: r.title,
        clientId: r.clientId,
        clientName: r.client.companyName,
        clientSector: r.client.sector as SectorType,
        productAnalysisId: r.productAnalysisId ?? undefined,
        productName: r.productAnalysis?.productName,
        questionnaireId: r.questionnaireId ?? undefined,
        status: r.status,
        modelsUsed: r.modelsUsed,
        consensusReport: r.consensusReport as unknown as ConsensusReportPayload,
        confidenceScore: r.confidenceScore,
        attachmentUrls: r.attachmentUrls,
        createdAt: r.createdAt.toISOString(),
      }));
    } catch {
      return getMemStore().reports;
    }
  }
  return getMemStore().reports;
}

export async function getGrowthReportById(id: string): Promise<GrowthReportDTO | null> {
  const all = await listGrowthReports();
  return all.find((r) => r.id === id) ?? null;
}

export async function saveGrowthReport(
  input: Omit<GrowthReportDTO, "id" | "createdAt">
): Promise<GrowthReportDTO> {
  if (isDatabaseConfigured()) {
    try {
      const r = await prisma.growthReport.create({
        data: {
          title: input.title,
          clientId: input.clientId,
          productAnalysisId: input.productAnalysisId ?? null,
          questionnaireId: input.questionnaireId ?? null,
          status: input.status,
          modelsUsed: input.modelsUsed,
          consensusReport: input.consensusReport as unknown as object,
          confidenceScore: input.confidenceScore,
          attachmentUrls: input.attachmentUrls,
        },
        include: { client: true },
      });
      return {
        ...input,
        id: r.id,
        clientName: r.client.companyName,
        clientSector: r.client.sector as SectorType,
        createdAt: r.createdAt.toISOString(),
      };
    } catch {
      // fallback
    }
  }

  const created: GrowthReportDTO = {
    ...input,
    id: `rep_${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  getMemStore().reports.unshift(created);
  return created;
}
