const baseUrl = "https://jsonplaceholder.typicode.com";

// Функція отримує дані з API
export const getAll = async <T>(endpoint: string): Promise<T> => {

    // Відправляємо GET-запит
    const responseResult = await fetch(`${baseUrl}${endpoint}`)
        .then((response: Response) => response.json());

    // Повертаємо отримані дані потрібного типу
    return responseResult as T;
};


