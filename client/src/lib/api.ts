/** Calls one of the serverless endpoints and throws on a non-2xx answer. */
export async function apiRequest({ method, url, data }: { method: string; url: string; data?: unknown }) {
  const res = await fetch(url, {
    method,
    headers: data ? { "Content-Type": "application/json" } : {},
    body: data ? JSON.stringify(data) : undefined,
  });
  if (!res.ok) throw new Error(`${res.status}: ${(await res.text()) || res.statusText}`);
  return res;
}
