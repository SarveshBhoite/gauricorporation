import { NextResponse } from "next/server";
import { createSessionToken, SESSION_COOKIE_NAME } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { email?: string; password?: string };
    const expectedEmail = process.env.ADMIN_EMAIL || "consultant@gauricorp.in";
    const expectedPassword = process.env.ADMIN_PASSWORD || "Gauri@2026!";

    if (
      body.email?.trim().toLowerCase() !== expectedEmail.toLowerCase() ||
      body.password !== expectedPassword
    ) {
      return NextResponse.json(
        { error: "Invalid consultant credentials" },
        { status: 401 }
      );
    }

    const token = await createSessionToken({
      email: expectedEmail,
      name: "Senior Managing Consultant",
      role: "CONSULTANT_ADMIN",
    });

    const response = NextResponse.json({ ok: true });
    response.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
