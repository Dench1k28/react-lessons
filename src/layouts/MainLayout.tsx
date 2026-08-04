// Імпортуємо Outlet для відображення вкладених сторінок
import { Outlet } from "react-router-dom";

// Імпортуємо компонент меню
import Menu from "../components/menu/Menu.tsx";

// Компонент головного макета
export const MainLayout = () => {

    // Повертаємо розмітку
    return (

        <>

            {/* Відображаємо меню */}
            <Menu/>

            {/* Тут будуть відкриватися сторінки */}
            <Outlet/>

        </>

    )
}