import type { ApiClient } from "../core/apiClient";

export class ProductClient {
  constructor(private api: ApiClient) {}

  getProduct(productId: string) {
    return this.api.get(`/product/${productId}`, {
      headers: { accept: "text/html" },
    });
  }
}
