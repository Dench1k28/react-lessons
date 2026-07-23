import { useEffect, useState } from "react";
import type { ProductModel } from "../../models/ProductModel";
import { loadProducts } from "../../service/api.service";
import { Product } from "../product-component/Product";

export const Products = () => {

    const [products, setProducts] = useState<ProductModel[]>([]);

    useEffect(() => {
        loadProducts().then(value => setProducts(value));
    }, []);

    return (
        <div>
            {
                products.map(product => (
                    <Product
                        key={product.id}
                        product={product}
                    />
                ))
            }
        </div>
    );
};