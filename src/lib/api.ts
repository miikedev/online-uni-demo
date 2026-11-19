import type { z } from "zod";

/** Per-request overrides. Tests inject a base URL and fetcher; app code uses
 * VITE_API_BASE_URL and the platform fetch. */
export interface ApiRequestInit {
  baseUrl?: string;
  fetcher?: typeof fetch;
}

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

function configuredBaseUrl(): string {
  const value = import.meta.env.VITE_API_BASE_URL;
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(
      "VITE_API_BASE_URL is not configured. Copy .env.example to .env and set the backend URL.",
    );
  }
  return value.trim().replace(/\/+$/, "");
}

/** Validate every JSON response at the network boundary before it reaches UI. */
export async function fetchApi<T>(
  path: string,
  schema: z.ZodType<T>,
  params?: Record<string, string | number | undefined>,
  init: ApiRequestInit = {},
): Promise<T> {
  const baseUrl = (init.baseUrl ?? configuredBaseUrl()).replace(/\/+$/, "");
  const url = new URL(`${baseUrl}${path.startsWith("/") ? path : `/${path}`}`);
  for (const [key, value] of Object.entries(params ?? {})) {
    if (value !== undefined && value !== "") url.searchParams.set(key, String(value));
  }

  const response = await (init.fetcher ?? fetch)(url, {
    headers: { Accept: "application/json" },
  });
  if (!response.ok) {
    throw new ApiError(`API request failed (${response.status}) for ${path}`, response.status);
  }
  return schema.parse(await response.json());
}

/** A missing resource is a normal result for detail pages, not an API failure. */
export async function fetchApiOrNull<T>(
  path: string,
  schema: z.ZodType<T>,
  params?: Record<string, string | number | undefined>,
  init: ApiRequestInit = {},
): Promise<T | null> {
  try {
    return await fetchApi(path, schema, params, init);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}
