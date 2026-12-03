import { NextResponse } from "next/server";
import { z } from "zod";
import {
  createQuestionnaireResponse,
  listQuestionnaireResponses,
  listQuestionnaireTemplates,
} from "@/lib/store";

const responseSchema = z.object({
  clientId: z.string().min(1),
  templateId: z.string().min(1),
  answers: z.record(z.string(), z.union([z.string(), z.number()])),
  submittedBy: z.string().optional().default("Senior Consultant"),
});

export async function GET() {
  const [templates, responses] = await Promise.all([
    listQuestionnaireTemplates(),
    listQuestionnaireResponses(),
  ]);
  return NextResponse.json({ templates, responses });
}

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = responseSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid questionnaire submission" },
        { status: 400 }
      );
    }

    const created = await createQuestionnaireResponse(parsed.data);
    return NextResponse.json({ response: created }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to save questionnaire response" },
      { status: 500 }
    );
  }
}
