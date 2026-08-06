
import "./App.css";
import { useState } from "react";
import { LeftBranch } from "./components/LeftBranch.tsx";
import { RightBranch } from "./components/RightBranch.tsx";
import { init, MyContext } from "./context/MyContext.tsx";

function App() {

    const [counter, setCounter] = useState<number>(init.counterValue);
    const [theme, setTheme] = useState<"light" | "dark">(init.theme);

    return (
        <MyContext.Provider
            value={{
                counterValue: counter,

                increment: (obj) => {
                    setCounter(obj + 1);
                },

                theme: theme,

                changeTheme: () => {
                    if (theme === "light") {
                        setTheme("dark");
                    } else {
                        setTheme("light");
                    }
                }
            }}
        >
            <div className={theme}>

                <h1>Component Tree</h1>

                <div className="branches">
                    <LeftBranch/>
                    <RightBranch/>
                </div>

            </div>
        </MyContext.Provider>
    );
}

export default App;