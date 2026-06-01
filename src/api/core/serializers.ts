import type { ApiClientConfig } from "./apiTypes";

export function buildUrlWithQuery(baseUrl: string, query?: Record<string, any>) {
  if (!query) return baseUrl;
  const url = new URL(baseUrl);
  for (const [k, v] of Object.entries(query)) {
    if (v === undefined || v === null) continue;
    url.searchParams.set(k, String(v));
  }
  return url.toString();
}

export function normalizeHeaders(headers: Record<string, string>) {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(headers)) out[k.toLowerCase()] = v;
  return out;
}

export function safeJsonParse(text?: string) {
  if (!text) return undefined;
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

export function redactHeaders(
  headers: Record<string, string>,
  config?: Pick<ApiClientConfig, "redactHeaders">
) {
  const redact = new Set((config?.redactHeaders ?? []).map(h => h.toLowerCase()));
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(headers)) {
    out[k] = redact.has(k.toLowerCase()) ? "***REDACTED***" : v;
  }
  return out;
}

export function truncate(text: string | undefined, maxChars: number) {
  if (!text) return text;
  if (text.length <= maxChars) return text;
  return `${text.slice(0, maxChars)}…(truncated)`;
}
