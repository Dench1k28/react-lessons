import type {FC} from "react";
import type { ProductModel } from "../../models/ProductModel";

type PropType = {
    product: ProductModel;
};

export const Product: FC<PropType> = ({ product }) => {

    return (
        <div className="product">

            <h2>{product.title}</h2>

            <p>
                <b>Description:</b> {product.description}
            </p>

            <p>
                <b>Category:</b> {product.category}
            </p>

            <p>
                <b>Price:</b> ${product.price}
            </p>

            <p>
                <b>Discount:</b> {product.discountPercentage}%
            </p>

            <p>
                <b>Rating:</b> {product.rating}
            </p>

            <p>
                <b>Stock:</b> {product.stock}
            </p>

            <h4>Tags</h4>

            <ul>
                {product.tags.map(tag => (
                    <li key={tag}>
                        {tag}
                    </li>
                ))}
            </ul>

        </div>
    );
};