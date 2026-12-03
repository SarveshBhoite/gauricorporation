export type SectorType =
  | "AGRICULTURE"
  | "MANUFACTURING"
  | "TEXTILES"
  | "CHEMICALS"
  | "FMCG"
  | "METALS_ENGINEERING"
  | "OTHER";

export type DataSourceMode = "API" | "AI_CONSENSUS" | "HYBRID";

export interface StateMarketMetric {
  state: string;
  mandiOrHub: string;
  modalPriceInr: number;
  minPriceInr: number;
  maxPriceInr: number;
  demandScore: number; // 0-100
  supplyStatus: "Surplus" | "Balanced" | "Deficit";
  yoyChangePct: number;
}

export interface CountryTradeMetric {
  country: string;
  region: string;
  tradeType: "EXPORT" | "IMPORT";
  fobPriceUsdPerMt: number;
  landedPriceUsdPerMt: number;
  tariffPct: number;
  demandScore: number; // 0-100
  annualVolumeMt: number;
  marginOpportunityPct: number;
  complianceNotes: string;
}

export interface ProductIntelligenceResult {
  id: string;
  productName: string;
  hsCode: string;
  category: string;
  unit: string;
  dataSourceMode: DataSourceMode;
  domesticAvgPrice: number;
  domesticMinPrice: number;
  domesticMaxPrice: number;
  exportAvgPriceUsd: number;
  importAvgPriceUsd: number;
  demandIndex: number;
  yoyGrowthPct: number;
  statePrices: StateMarketMetric[];
  countryTrade: CountryTradeMetric[];
  arbitrageSummary: string;
  providerMetadata: {
    apiUsed: boolean;
    aiModelsUsed: string[];
    isSimulatedApi: boolean;
    fetchedAt: string;
  };
  createdAt: string;
}

export interface AIModelAnalysis {
  modelId: string;
  modelLabel: string;
  provider: "OpenAI" | "Google Gemini" | "Anthropic Claude";
  isSimulated: boolean;
  executiveSummary: string;
  projectedMarginPct: number;
  recommendedStates: string[];
  recommendedCountries: string[];
  pricingStrategy: string;
  growthRoadmap: string[];
  risksAndMitigations: string[];
  confidenceScore: number;
}

export interface ConsensusReportPayload {
  executiveSummary: string;
  averagedProjectedMarginPct: number;
  averagedConfidenceScore: number;
  modelAgreementScore: number;
  topDomesticStates: Array<{
    state: string;
    rationale: string;
    targetPriceInr: number;
  }>;
  topExportDestinations: Array<{
    country: string;
    rationale: string;
    targetFobUsdPerMt: number;
    estimatedMarginPct: number;
  }>;
  pricingAndArbitrageStrategy: string;
  ninetyDayActionPlan: string[];
  oneYearGrowthPlan: string[];
  riskMatrix: Array<{
    risk: string;
    severity: "High" | "Medium" | "Low";
    mitigation: string;
  }>;
  modelBreakdown: AIModelAnalysis[];
}

export interface QuestionItem {
  id: string;
  label: string;
  type: "text" | "number" | "select" | "textarea";
  options?: string[];
  required?: boolean;
  placeholder?: string;
}

export interface QuestionnaireTemplateDTO {
  id: string;
  title: string;
  sector: SectorType;
  description: string;
  questions: QuestionItem[];
  isDefault: boolean;
}

export interface ClientDTO {
  id: string;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  sector: SectorType;
  locationState: string;
  locationCity: string;
  primaryProducts: string[];
  annualRevenue: string;
  targetMarkets: string[];
  logoUrl?: string;
  notes?: string;
  createdAt: string;
}

export interface QuestionnaireResponseDTO {
  id: string;
  clientId: string;
  clientName?: string;
  templateId: string;
  templateTitle?: string;
  answers: Record<string, string | number>;
  submittedBy: string;
  createdAt: string;
}

export interface GrowthReportDTO {
  id: string;
  title: string;
  clientId: string;
  clientName?: string;
  clientSector?: SectorType;
  productAnalysisId?: string;
  productName?: string;
  questionnaireId?: string;
  status: "DRAFT" | "GENERATING" | "COMPLETED" | "FAILED";
  modelsUsed: string[];
  consensusReport: ConsensusReportPayload;
  confidenceScore: number;
  attachmentUrls: string[];
  createdAt: string;
}
