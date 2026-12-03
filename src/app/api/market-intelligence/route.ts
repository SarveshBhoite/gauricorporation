import { NextResponse } from "next/server";
import { z } from "zod";
import { analyzeProductMarket } from "@/lib/market-data";
import { listProductAnalyses, saveProductAnalysis } from "@/lib/store";

const analyzeSchema = z.object({
  productName: z.string().min(2).max(120),
  mode: z.enum(["API", "AI_CONSENSUS", "HYBRID"]).default("HYBRID"),
  save: z.boolean().default(true),
});

export async function GET() {
  const analyses = await listProductAnalyses();
  return NextResponse.json({ analyses });
}

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = analyzeSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please provide a valid product name." },
        { status: 400 }
      );
    }

    const result = await analyzeProductMarket(
      parsed.data.productName,
      parsed.data.mode
    );
    const saved = parsed.data.save ? await saveProductAnalysis(result) : result;

    return NextResponse.json({ analysis: saved });
  } catch {
    return NextResponse.json(
      { error: "Failed to analyze product market data" },
      { status: 500 }
    );
  }
}
