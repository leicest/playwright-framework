import { test } from "@playwright/test";
import { ApiClient } from "../../src/api/core/apiClient";
import { ProductClient } from "../../src/api/clients/productClient";
import { attachExchange } from "../../src/api/core/reporting";
import { expectHeader, expectStatus } from "../../src/api/core/validators";

test("Product page GET", async ({ request }) => {
  const config = {
    baseURL: "https://practicesoftwaretesting.com",
    redactHeaders: ["authorization"],
  };

  const api = new ApiClient({ request, config });
  const product = new ProductClient(api);

  const { exchange } = await product.getProduct("01KEXMW6VSEM2XHQE5MZ8RFN2S");

  await attachExchange("getProductPage", exchange, config);

  expectStatus(exchange, 200);
  expectHeader(exchange, "content-type", /text\/html/i);
});
