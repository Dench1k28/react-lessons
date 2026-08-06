import { createContext } from "react";

type ThemeType = "light" | "dark";

type MyContextType = {
    counterValue: number;
    increment: (obj: number) => void;
    theme: ThemeType;
    changeTheme: () => void;
};

export const init: MyContextType = {
    counterValue: 0,

    increment: (obj: number) => {
        console.log(obj);
    },

    theme: "light",

    changeTheme: () => {
    }
};

export const MyContext = createContext<MyContextType>(init);