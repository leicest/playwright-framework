import { test } from "@playwright/test";
import type { ApiExchange, ApiClientConfig } from "./apiTypes";
import { truncate } from "./serializers";

export async function attachExchange(
  name: string,
  exchange: ApiExchange,
  config?: Pick<ApiClientConfig, "maxBodyLogChars">
) {
  const max = config?.maxBodyLogChars ?? 50000;
  const safe = {
    request: exchange.request,
    response: {
      ...exchange.response,
      bodyText: truncate(exchange.response.bodyText, max),
    },
  };

  await test.info().attach(`${name}-exchange.json`, {
    body: JSON.stringify(safe, null, 2),
    contentType: "application/json",
  });
}
