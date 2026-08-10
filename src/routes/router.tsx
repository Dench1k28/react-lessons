import { createBrowserRouter } from "react-router-dom";

import { UsersPage } from "../pages/UsersPage.tsx";
import { PostsPage } from "../pages/PostsPage.tsx";
import { CommentsPage } from "../pages/CommentsPage.tsx";
import { ComplexPage } from "../pages/ComplexPage.tsx";
import App from "../App.tsx";

// Створюємо маршрути
export const routes = createBrowserRouter([
    {
        // Головний маршрут
        path: "/",
        element: <App/>,

        // Вкладені маршрути
        children: [
            {
                path: "users",
                element: <UsersPage/>
            },
            {
                path: "posts",
                element: <PostsPage/>
            },
            {
                path: "comments",
                element: <CommentsPage/>
            },
            {
                path: "complex",
                element: <ComplexPage/>
            }
        ]
    }
]);