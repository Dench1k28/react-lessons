// Імпортуємо createRoot
import { createRoot } from 'react-dom/client';

// Підключаємо стилі
import './index.css';

// Імпортуємо RouterProvider
import { RouterProvider } from "react-router-dom";

// Імпортуємо маршрути
import { routes } from "./routes/routes.tsx";

// Знаходимо root та запускаємо React
createRoot(document.getElementById('root')!)
    .render(

        // Підключаємо роутер
        <RouterProvider router={routes}/>

    );