import type { ProductModel } from "../models/ProductModel";
import type { ProductResponseDummyjson } from "../models/ProductResponseDummyjson";

const endpointProducts = import.meta.env.VITE_API_BASE_URL + "/products";

const loadProducts = async (): Promise<ProductModel[]> => {

      const response: ProductResponseDummyjson = await fetch(endpointProducts)
          .then(value => value.json());

      return response.products;
}

export { loadProducts };