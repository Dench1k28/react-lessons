// Інтерфейс коментаря
export interface IComment {

    // ID поста, до якого належить коментар
    postId: number;

    // ID коментаря
    id: number;

    // Назва коментаря
    name: string;

    // Email автора
    email: string;

    // Текст коментаря
    body: string;
}