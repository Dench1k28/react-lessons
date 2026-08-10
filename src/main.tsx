import { createRoot } from "react-dom/client";
import "./index.css";
import { Provider } from "react-redux";
import { RouterProvider } from "react-router-dom";
import { routes } from "./routes/router.tsx";
import { store } from "./redux/store.ts";

// Знаходимо root і запускаємо React
createRoot(document.getElementById("root")!).render(

    // Підключаємо Redux store
    <Provider store={store}>

        {/* Підключаємо маршрути */}
        <RouterProvider router={routes}/>

    </Provider>
);


