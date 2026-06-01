import { expect } from "@playwright/test";
import type { ApiExchange } from "./apiTypes";

export function expectStatus(exchange: ApiExchange, allowed: number | number[]) {
  const allowedList = Array.isArray(allowed) ? allowed : [allowed];
  expect(allowedList).toContain(exchange.response.status);
}

export function expectHeader(exchange: ApiExchange, headerName: string, matcher: RegExp | string) {
  const key = headerName.toLowerCase();
  const value = exchange.response.headers[key];
  expect(value).toBeTruthy();
  matcher instanceof RegExp ? expect(value).toMatch(matcher) : expect(value).toBe(matcher);
}
