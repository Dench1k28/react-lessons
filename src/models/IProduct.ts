// Інтерфейс продукту
export interface Product {

    // ID продукту
    id: number;

    // Назва
    title: string;

    // Опис
    description: string;

    // Категорія
    category: string;

    // Ціна
    price: number;

    // Відсоток знижки
    discountPercentage: number;

    // Рейтинг
    rating: number;

    // Кількість на складі
    stock: number;

    // Теги
    tags: string[];

    // Бренд
    brand: string;

    // Артикул
    sku: string;

    // Вага
    weight: number;

    // Розміри
    dimensions: IDimensions;

    // Інформація про гарантію
    warrantyInformation: string;

    // Інформація про доставку
    shippingInformation: string;

    // Статус наявності
    availabilityStatus: string;

    // Відгуки
    reviews: IReviews;

    // Політика повернення
    returnPolicy: string;

    // Мінімальна кількість для замовлення
    minimumOrderQuantity: number;

    // Додаткова інформація
    meta: IMeta;

    // Масив зображень
    images: string[];

    // Головне зображення
    thumbnail: string;

}

// Інтерфейс розмірів
interface IDimensions {

    // Ширина
    width: number;

    // Висота
    height: number;

    // Глибина
    depth: number;
}

// Інтерфейс відгуків
interface IReviews {

    // Оцінка
    ratting: number;

    // Коментар
    comment: string;

    // Дата
    date: string;

    // Ім'я автора
    reviewerName: string;

    // Email автора
    reviewerEmail: string;
}

// Інтерфейс додаткових даних
interface IMeta {

    // Дата створення
    createdAt: string;

    // Дата оновлення
    updatedAt: string;

    // Штрихкод
    barcode: string;

    // QR-код
    qrCode: string;
}

// Клас продукту
export class IProduct {
}