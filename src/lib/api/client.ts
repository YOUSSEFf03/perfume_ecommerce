import { API_BASE_URL } from "./config";

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly path: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

interface RequestOptions {
  searchParams?: Record<string, string | number | boolean | undefined>;
  /** Seconds before Next.js revalidates this fetch. Omit for an always-fresh request. */
  revalidate?: number | false;
}

function buildUrl(path: string, searchParams?: RequestOptions["searchParams"]): string {
  const url = new URL(path, `${API_BASE_URL}/`);
  if (searchParams) {
    for (const [key, value] of Object.entries(searchParams)) {
      if (value !== undefined) url.searchParams.set(key, String(value));
    }
  }
  return url.toString();
}

async function parseErrorMessage(res: Response): Promise<string> {
  try {
    const body = (await res.json()) as { message?: string | string[] };
    if (Array.isArray(body.message)) return body.message.join(", ");
    if (typeof body.message === "string") return body.message;
  } catch {
    // Response wasn't JSON — fall through to the generic message below.
  }
  return `Request to ${res.url} failed with status ${res.status}`;
}

export async function apiFetch<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const url = buildUrl(path, options.searchParams);

  let res: Response;
  try {
    res = await fetch(url, {
      next: { revalidate: options.revalidate ?? 60 },
    });
  } catch {
    throw new ApiError(
      "Could not reach the Quick Chic API. Is the backend running?",
      0,
      path,
    );
  }

  if (!res.ok) {
    throw new ApiError(await parseErrorMessage(res), res.status, path);
  }

  return res.json() as Promise<T>;
}
