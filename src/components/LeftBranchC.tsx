import { useContext } from "react";
import { MyContext } from "../context/MyContext.tsx";

export const LeftBranchC = () => {

    const { counterValue, theme } = useContext(MyContext);

    return (
        <div>
            Left Branch C

            <h3>Context values</h3>

            <p>Counter: {counterValue}</p>

            <p>Theme: {theme}</p>
        </div>
    );
};