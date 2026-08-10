// Інтерфейс поста
export interface IPost {

    // ID користувача, якому належить пост
    userId: number;

    // ID поста
    id: number;

    // Заголовок поста
    title: string;

    // Текст поста
    body: string;
}