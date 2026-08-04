// Імпортуємо модель продукту
import { IProduct } from './IProduct';

// Тип відповіді від API
export type IProductsResponseModelType = {

    // Загальна кількість продуктів
    total: number

    // Скільки продуктів пропущено
    skip: number

    // Кількість продуктів у відповіді
    limit: number

    // Масив продуктів
    products: IProduct[]

}