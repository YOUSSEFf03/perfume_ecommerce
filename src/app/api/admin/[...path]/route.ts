import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { API_BASE_URL } from "@/lib/api/config";
import { ADMIN_TOKEN_COOKIE } from "@/lib/admin/auth/constants";

/**
 * Backend-for-frontend proxy used by the admin dashboard: forwards /api/admin/<path>
 * to ${API_BASE_URL}/<path> verbatim (callers include "admin/" themselves when the
 * backend route needs it, e.g. "admin/products"; public sub-resources like
 * "categories" or "site-settings" are passed as-is), attaching the Bearer token from
 * the httpOnly cookie server-side. The admin JWT never reaches client-side JS, which
 * is the whole point of this indirection.
 */
async function proxy(request: NextRequest, segments: string[]): Promise<NextResponse> {
  const token = (await cookies()).get(ADMIN_TOKEN_COOKIE)?.value;
  if (!token) {
    return NextResponse.json({ statusCode: 401, message: "Not authenticated." }, { status: 401 });
  }

  const targetUrl = new URL(`/${segments.join("/")}`, API_BASE_URL);
  targetUrl.search = request.nextUrl.search;

  const headers = new Headers({ Authorization: `Bearer ${token}` });
  let body: BodyInit | undefined;

  if (request.method !== "GET" && request.method !== "HEAD") {
    const contentType = request.headers.get("content-type") ?? "";
    if (contentType.includes("multipart/form-data")) {
      body = await request.formData();
    } else if (contentType.includes("application/json")) {
      headers.set("Content-Type", "application/json");
      body = await request.text();
    }
  }

  let upstream: Response;
  try {
    upstream = await fetch(targetUrl, { method: request.method, headers, body });
  } catch {
    return NextResponse.json(
      { statusCode: 502, message: "Could not reach the Quick Chic API. Is the backend running?" },
      { status: 502 },
    );
  }

  const responseBody = await upstream.text();
  return new NextResponse(responseBody, {
    status: upstream.status,
    headers: { "Content-Type": upstream.headers.get("content-type") ?? "application/json" },
  });
}

type RouteContext = { params: Promise<{ path: string[] }> };

export async function GET(request: NextRequest, { params }: RouteContext) {
  return proxy(request, (await params).path);
}
export async function POST(request: NextRequest, { params }: RouteContext) {
  return proxy(request, (await params).path);
}
export async function PATCH(request: NextRequest, { params }: RouteContext) {
  return proxy(request, (await params).path);
}
export async function DELETE(request: NextRequest, { params }: RouteContext) {
  return proxy(request, (await params).path);
}
