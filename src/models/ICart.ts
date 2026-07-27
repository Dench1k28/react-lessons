import type { IProduct } from "./IProduct";

export interface ICart {
    id: number;
    products: IProduct[];
    total: number;
    discountTotal: number;
    userId: number;
    totalProducts: number;
    totalQuantity: number;
}