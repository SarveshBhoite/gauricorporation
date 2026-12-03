import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient, listClients } from "@/lib/store";

const clientSchema = z.object({
  companyName: z.string().min(2),
  contactPerson: z.string().min(2),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().optional().default(""),
  sector: z
    .enum([
      "AGRICULTURE",
      "MANUFACTURING",
      "TEXTILES",
      "CHEMICALS",
      "FMCG",
      "METALS_ENGINEERING",
      "OTHER",
    ])
    .default("AGRICULTURE"),
  locationState: z.string().optional().default(""),
  locationCity: z.string().optional().default(""),
  primaryProducts: z.array(z.string()).default([]),
  annualRevenue: z.string().optional().default(""),
  targetMarkets: z.array(z.string()).default([]),
  logoUrl: z.string().optional(),
  notes: z.string().optional(),
});

export async function GET() {
  const clients = await listClients();
  return NextResponse.json({ clients });
}

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = clientSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid client fields", details: parsed.error.flatten() },
        { status: 400 }
      );
    }
    const client = await createClient({
      ...parsed.data,
      email: parsed.data.email ?? "",
    });
    return NextResponse.json({ client }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to create client" },
      { status: 500 }
    );
  }
}
