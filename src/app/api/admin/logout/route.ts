import { NextResponse } from "next/server";
import { ADMIN_TOKEN_COOKIE } from "@/lib/admin/auth/constants";

export async function POST() {
  const response = NextResponse.json({ success: true });
  response.cookies.set(ADMIN_TOKEN_COOKIE, "", { path: "/", maxAge: 0 });
  return response;
}
