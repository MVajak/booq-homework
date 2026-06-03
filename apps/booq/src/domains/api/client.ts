/**
 * Tiny fetch wrapper around the mock JSON "API".
 *
 * There is no real backend for this take-home — data is served from a static
 * file in `public/`. This wrapper mirrors how a real API client would look
 * (typed response, structured error) so swapping in a real endpoint later is
 * a one-line change in the query layer.
 */

export class ApiError extends Error {
  status: number;

  constructor(status: number, message?: string) {
    super(message ?? `Request failed (${status})`);
    this.name = 'ApiError';
    this.status = status;
  }
}

/**
 * Artificial latency for the static-file "API" so loading states are visible.
 * A real backend has real latency; this stands in for it. Set to `0` to disable.
 * Remove this (and the `delay` call below) when a real endpoint is swapped in.
 */
const MOCK_LATENCY_MS = 800;

const delay = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchJson<T>(path: string): Promise<T> {
  if (MOCK_LATENCY_MS > 0) {
    await delay(MOCK_LATENCY_MS);
  }

  let response: Response;
  try {
    response = await fetch(path);
  } catch (cause) {
    // Network-level failure (offline, DNS, etc.)
    throw new ApiError(0, cause instanceof Error ? cause.message : 'Network error');
  }

  if (!response.ok) {
    throw new ApiError(response.status, `Failed to load ${path} (${response.status})`);
  }

  return (await response.json()) as T;
}
