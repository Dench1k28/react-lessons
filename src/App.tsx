import "./App.css";
import { Outlet } from "react-router-dom";
import { Menu } from "./components/menu/Menu.tsx";

// Головний компонент
const App = () => {

    // Повертаємо меню та сторінку
    return (
        <>
            <Menu/>

            {/* Тут відображається сторінка з router */}
            <Outlet/>
        </>
    );
};

export default App;
