// Імпортуємо Link для переходу між сторінками
import { Link } from "react-router-dom";

// Компонент меню
const Menu = () => {
    // Повертаємо розмітку
    return (
        <div>
            <ul>

                {/* Посилання на головну сторінку */}
                <li><Link to={'/'}>home</Link></li>

                {/* Посилання на сторінку входу */}
                <li><Link to={'/login'}>login</Link></li>

                {/* Посилання на захищену сторінку */}
                <li><Link to={'/auth/resources'}>resources</Link></li>

            </ul>

            {/* Лінія під меню */}
            <hr/>
        </div>
    )
};

// Експортуємо компонент
export default Menu;