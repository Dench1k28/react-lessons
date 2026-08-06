import { useContext } from "react";
import { MyContext } from "../context/MyContext.tsx";

export const RightBranchC = () => {

    const {
        counterValue,
        increment,
        theme,
        changeTheme
    } = useContext(MyContext);

    return (
        <div>
            Right Branch C

            <button onClick={() => increment(counterValue)}>
                Increment Counter
            </button>

            <br/><br/>

            <button onClick={changeTheme}>
                {theme === "light" ? "Dark Theme" : "Light Theme"}
            </button>
        </div>
    );
};