const rawApiUrl = process.env.NEXT_PUBLIC_API_URL;

if (!rawApiUrl && process.env.NODE_ENV === "production") {
  throw new Error(
    "NEXT_PUBLIC_API_URL is not set. Set it in your hosting provider's environment " +
      "variables to the deployed backend URL — without it the app would silently fall " +
      "back to http://localhost:3001 in production.",
  );
}

/** Base URL of the Quick Chic NestJS API, e.g. "http://localhost:3001". No trailing slash. */
export const API_BASE_URL = (rawApiUrl ?? "http://localhost:3001").replace(/\/+$/, "");
