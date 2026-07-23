import type { ProductModel } from "./ProductModel";

export interface ProductResponseDummyjson {
    products: ProductModel[];
    total: number;
    skip: number;
    limit: number;
}