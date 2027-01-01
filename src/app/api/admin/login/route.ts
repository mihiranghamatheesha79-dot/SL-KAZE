import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE, checkOwnerPassword, sessionMaxAge, sessionToken } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const password = typeof body.password === "string" ? body.password : "";

    if (!password || !checkOwnerPassword(password)) {
      return NextResponse.json({ error: "Incorrect owner password." }, { status: 401 });
    }

    const isSecure = request.nextUrl.protocol === "https:";
    const response = NextResponse.json({ ok: true });
    response.cookies.set(ADMIN_COOKIE, sessionToken(), {
      httpOnly: true,
      sameSite: "lax",
      secure: isSecure,
      path: "/",
      maxAge: sessionMaxAge(),
    });
    return response;
  } catch {
    return NextResponse.json({ error: "Unable to sign in." }, { status: 400 });
  }
}
