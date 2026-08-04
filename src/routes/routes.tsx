// Імпортуємо функцію для створення роутів
import { createBrowserRouter } from "react-router-dom";

// Імпортуємо головний макет
import { MainLayout } from "../layouts/MainLayout.tsx";

// Імпортуємо сторінки
import { HomePage } from "../pages/HomePage.tsx";
import { LoginPage } from "../pages/LoginPage.tsx";
import { AuthResourcesPage } from "../pages/AuthResourcesPage.tsx";

// Створюємо маршрути
export const routes = createBrowserRouter([
    {
        // Головний шлях
        path: '/',

        // Головний макет
        element: <MainLayout/>,

        // Вкладені сторінки
        children: [

            // Головна сторінка
            { index: true, element: <HomePage/> },

            // Сторінка входу
            { path: 'login', element: <LoginPage/> },

            // Захищена сторінка
            { path: '/auth/resources', element: <AuthResourcesPage/> },

        ]
    }

]);