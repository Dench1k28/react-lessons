// Імпортуємо хук useEffect
import { useEffect } from "react";

// Імпортуємо функції роботи з API
import { loadAuthProducts, refresh } from "../services/api.service.ts";

// Компонент захищеної сторінки
export const AuthResourcesPage = () => {

    // Виконується один раз після відкриття сторінки
    useEffect(() => {

        // Отримуємо захищені дані
        loadAuthProducts()
            .then(products => {

                // Виводимо дані в консоль
                console.log(products);

            })
            .catch(reason => {

                // Виводимо помилку
                console.log(reason);

                // Оновлюємо токен
                refresh()

                    // Повторно отримуємо дані
                    .then(() => loadAuthProducts())

                    // Виводимо отримані дані
                    .then(value => console.log(value));

            });

    }, []);

    // Повертаємо розмітку
    return (
        <>
            Auth Resources Page
        </>
    )
}