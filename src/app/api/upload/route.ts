import { NextResponse } from "next/server";
import { uploadBase64ToImageKit } from "@/lib/imagekit";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      fileData?: string;
      fileName?: string;
      folder?: string;
    };

    if (!body.fileData || !body.fileName) {
      return NextResponse.json(
        { error: "fileData and fileName are required" },
        { status: 400 }
      );
    }

    const result = await uploadBase64ToImageKit(
      body.fileData,
      body.fileName,
      body.folder || "/gauri-corp"
    );

    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "ImageKit upload failed" },
      { status: 500 }
    );
  }
}
