import type { ApiClientDeps, ApiRequestOptions, ApiSendResult } from "./apiTypes";
import { buildUrlWithQuery, normalizeHeaders, redactHeaders, safeJsonParse } from "./serializers";

export class ApiClient {
  constructor(private deps: ApiClientDeps) {}

  async send<T = unknown>(opts: ApiRequestOptions): Promise<ApiSendResult<T>> {
    const { request, config } = this.deps;

    const fullUrl = opts.url.startsWith("http")
      ? opts.url
      : `${config.baseURL.replace(/\/$/, "")}/${opts.url.replace(/^\//, "")}`;

    const url = buildUrlWithQuery(fullUrl, opts.query);

    const headers: Record<string, string> = {
      ...(config.defaultHeaders ?? {}),
      ...(opts.headers ?? {}),
    };

    const start = Date.now();

    const raw = await request.fetch(url, {
      method: opts.method,
      headers,
      data: opts.body,
      timeout: opts.timeoutMs,
      failOnStatusCode: opts.failOnStatusCode ?? false,
    });

    const durationMs = Date.now() - start;

    const respHeaders = normalizeHeaders(raw.headers());
    const bodyText = await raw.text().catch(() => undefined);
    const bodyJson = safeJsonParse(bodyText);

    const safeReqHeaders = redactHeaders(headers, config);

    const exchange = {
      request: {
        method: opts.method,
        url,
        headers: safeReqHeaders,
        query: opts.query,
        body: opts.body,
      },
      response: {
        status: raw.status(),
        statusText: raw.statusText?.(),
        headers: respHeaders,
        bodyText,
        bodyJson,
        durationMs,
      },
    };

    const data = (bodyJson as T) ?? undefined;

    return { exchange, data, raw };
  }

  get<T>(url: string, options: Omit<ApiRequestOptions, "method" | "url"> = {}) {
    return this.send<T>({ method: "GET", url, ...options });
  }

  post<T>(url: string, options: Omit<ApiRequestOptions, "method" | "url"> = {}) {
    return this.send<T>({ method: "POST", url, ...options });
  }

  put<T>(url: string, options: Omit<ApiRequestOptions, "method" | "url"> = {}) {
    return this.send<T>({ method: "PUT", url, ...options });
  }

  patch<T>(url: string, options: Omit<ApiRequestOptions, "method" | "url"> = {}) {
    return this.send<T>({ method: "PATCH", url, ...options });
  }

  delete<T>(url: string, options: Omit<ApiRequestOptions, "method" | "url"> = {}) {
    return this.send<T>({ method: "DELETE", url, ...options });
  }
}
