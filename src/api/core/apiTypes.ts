import type { APIRequestContext, APIResponse } from "@playwright/test";

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export type ApiRequestOptions = {
  method: HttpMethod;
  url: string;
  headers?: Record<string, string>;
  query?: Record<string, string | number | boolean | undefined | null>;
  body?: unknown;
  timeoutMs?: number;
  failOnStatusCode?: boolean;
};

export type ApiExchange = {
  request: {
    method: HttpMethod;
    url: string;
    headers: Record<string, string>;
    query?: Record<string, unknown>;
    body?: unknown;
  };
  response: {
    status: number;
    statusText?: string;
    headers: Record<string, string>;
    bodyText?: string;
    bodyJson?: unknown;
    durationMs: number;
  };
};

export type ApiClientConfig = {
  baseURL: string;
  defaultHeaders?: Record<string, string>;
  redactHeaders?: string[];
  maxBodyLogChars?: number;
};

export type ApiClientDeps = {
  request: APIRequestContext;
  config: ApiClientConfig;
};

export type ApiSendResult<T = unknown> = {
  exchange: ApiExchange;
  data?: T;
  raw: APIResponse;
};
