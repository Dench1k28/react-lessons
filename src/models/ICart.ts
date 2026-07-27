import type {IProduct} from "./IProduct.ts";


export interface ICart {
    id: number;
    products: IProduct[];
    total: number;
    discountTotal: number;
    userid: number;
    totalProducts: number;
    totalQuantity: number;


}