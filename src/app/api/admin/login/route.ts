import { NextRequest, NextResponse } from "next/server";
import { API_BASE_URL } from "@/lib/api/config";
import { ADMIN_TOKEN_COOKIE, ADMIN_TOKEN_MAX_AGE_SECONDS } from "@/lib/admin/auth/constants";

export async function POST(request: NextRequest) {
  const body = await request.text();

  let upstream: Response;
  try {
    upstream = await fetch(new URL("/admin/auth/login", API_BASE_URL), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
    });
  } catch {
    return NextResponse.json(
      { statusCode: 502, message: "Could not reach the Quick Chic API. Is the backend running?" },
      { status: 502 },
    );
  }

  const data = (await upstream.json()) as { accessToken?: string; message?: string | string[] };

  if (!upstream.ok || !data.accessToken) {
    return NextResponse.json(data, { status: upstream.status || 401 });
  }

  const response = NextResponse.json({ success: true });
  response.cookies.set(ADMIN_TOKEN_COOKIE, data.accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: ADMIN_TOKEN_MAX_AGE_SECONDS,
  });
  return response;
}
