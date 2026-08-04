// Функція отримання даних з localStorage
export const retriveLocalStorage = <T>(key: string) => {

    // Отримуємо дані за ключем
    const object = localStorage.getItem(key) || '';

    // Якщо даних немає
    if (!object) {

        // Повертаємо порожній об'єкт
        return {} as T;
    }

    // Перетворюємо JSON у об'єкт
    const parse = JSON.parse(object);

    // Повертаємо готовий об'єкт
    return parse as T;
}