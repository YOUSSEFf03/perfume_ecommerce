import type { NextConfig } from "next";
import path from "path";

function parseOptionalUrl(name: string, value: string | undefined): URL | undefined {
  if (!value) return undefined;
  try {
    return new URL(value);
  } catch {
    throw new Error(`${name} is set but is not a valid URL: "${value}"`);
  }
}

const apiUrl = parseOptionalUrl("NEXT_PUBLIC_API_URL", process.env.NEXT_PUBLIC_API_URL) ?? new URL("http://localhost:3001");
const isLocalApi = ["localhost", "127.0.0.1", "::1"].includes(apiUrl.hostname);
const supabaseUrl = parseOptionalUrl("NEXT_PUBLIC_SUPABASE_URL", process.env.NEXT_PUBLIC_SUPABASE_URL);

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },
  allowedDevOrigins: ["*.ngrok-free.dev", "*.ngrok-free.app", "*.ngrok.app", "*.ngrok.io"],
  images: {
    remotePatterns: [
      {
        protocol: apiUrl.protocol.replace(":", "") as "http" | "https",
        hostname: apiUrl.hostname,
        port: apiUrl.port,
        pathname: "/uploads/**",
        search: "",
      },
      ...(supabaseUrl
        ? [
            {
              protocol: supabaseUrl.protocol.replace(":", "") as "http" | "https",
              hostname: supabaseUrl.hostname,
              pathname: "/storage/v1/object/public/**",
            },
          ]
        : []),
    ],
    // The API runs on localhost in dev; harmless there, and this stays off automatically
    // once NEXT_PUBLIC_API_URL points at a real domain in production.
    dangerouslyAllowLocalIP: isLocalApi,
  },
  experimental: {
    // Required for app/global-not-found.tsx: this app has multiple root layouts
    // ((site) and admin), so there's no single layout to compose a 404 page from.
    globalNotFound: true,
  },
};

export default nextConfig;
