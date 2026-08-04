// Інтерфейс користувача з токенами
export interface IUserWithTokens {

    // ID користувача
    id: number;

    // Логін
    username: string;

    // Електронна пошта
    email: string;

    // Ім'я
    firstName: string;

    // Прізвище
    lastName: string;

    // Стать
    gender: string;

    // Фото користувача
    image: string;

    // Токен доступу
    accessToken: string;

    // Токен оновлення
    refreshToken: string;
}