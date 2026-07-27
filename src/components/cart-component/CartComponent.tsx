import type { FC } from "react";
import type { ICart } from "../../models/ICart";

type Props = {
    cart: ICart;
};

export const CartComponent: FC<Props> = ({ cart }) => {

    return (
        <div className="border-2 my-3 p-3">

            <h2>Cart #{cart.id}</h2>

            <p>Total: {cart.total}$</p>

            <p>Discount Total: {cart.discountedTotal}$</p>

            <p>Total Products: {cart.totalProducts}</p>

            <p>Total Quantity: {cart.totalQuantity}</p>

            <h3>Products</h3>

            <ul>
                {
                    cart.products.map(product => (
                        <li key={product.id}>
                            {product.title}
                        </li>
                    ))
                }
            </ul>

        </div>
    );

};