// Імпортуємо axios
import axios from "axios";

// Імпортуємо моделі
import type { IUserWithTokens } from "../models/IUserWithTokens.ts";
import type { IProductsResponseModelType } from "../models/IProductsResponseModelType.ts";
import { retriveLocalStorage } from "./helpers.ts";
import type { ITokenPair } from "../models/ITokenPair.ts";

// Тип даних для входу
type LoginData = {
    username: string;
    password: string;
    expiresInMins: number;
}

// Створюємо axios
const axiosInstance = axios.create({
    baseURL: 'https://dummyjson.com/auth',
    headers: {}
});

// Перехоплюємо всі GET-запити
axiosInstance.interceptors.request.use((requestObject) => {

    // Якщо це GET-запит
    if (requestObject.method?.toUpperCase() === 'GET') {

        // Додаємо токен у заголовок
        requestObject.headers.Authorization = 'Bearer' + retriveLocalStorage<IUserWithTokens>('user').accessToken;

    }

    // Повертаємо запит
    return requestObject;
})

// Функція входу
export const login = async ({ username, password, expiresInMins }: LoginData): Promise<IUserWithTokens> => {

    // Відправляємо дані для входу
    const { data: userWithTokens } = await axiosInstance.post<IUserWithTokens>('/login', { username, password, expiresInMins });

    // Виводимо відповідь
    console.log(userWithTokens);

    // Зберігаємо користувача
    localStorage.setItem('user', JSON.stringify(userWithTokens));

    // Повертаємо користувача
    return userWithTokens;
}

// Клас продукту
class IProduct {
}

// Отримуємо захищені продукти
export const loadAuthProducts = async (): Promise<IProduct[]> => {

    // Отримуємо список продуктів
    const { data: { products } } = await axiosInstance.get<IProductsResponseModelType>('/products', {});

    // Виводимо продукти
    console.log(products);

    // Повертаємо продукти
    return products;
}

// Оновлюємо токен
export const refresh = async () => {

    // Отримуємо користувача з localStorage
    const iUserWithTokens = retriveLocalStorage<IUserWithTokens>('user');

    // Відправляємо refreshToken
    const { data: { accessToken, refreshToken } } = await axiosInstance.post<ITokenPair>('/refresh', {
        refreshToken: iUserWithTokens.refreshToken,
        expiresInMin: 1
    });

    // Виводимо нові токени
    console.log(accessToken);
    console.log(refreshToken);

    // Оновлюємо accessToken
    iUserWithTokens.accessToken = accessToken;

    // Оновлюємо refreshToken
    iUserWithTokens.refreshToken = refreshToken;

    // Зберігаємо оновлені дані
    localStorage.setItem('user', JSON.stringify(iUserWithTokens));
}