// Імпортуємо хук useEffect
import { useEffect } from "react";

// Імпортуємо функцію входу
import { login } from "../services/api.service.ts";

// Компонент сторінки входу
export const LoginPage = () => {

    // Виконується один раз після відкриття сторінки
    useEffect(() => {

        // Виконуємо вхід
        login({
            username: 'emilys',
            password: 'emilyspass',
            expiresInMins: 1
        });

    }, []);

    // Повертаємо розмітку
    return (
        <>
            Login page
        </>
    )
}