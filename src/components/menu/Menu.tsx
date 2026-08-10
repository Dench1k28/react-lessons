import { Link } from "react-router-dom";

// Компонент меню
export const Menu = () => {

    // Повертаємо посилання на сторінки
    return (
        <div>
            <Link to="/users">Users</Link>
            {" | "}
            <Link to="/posts">Posts</Link>
            {" | "}
            <Link to="/comments">Comments</Link>
            {" | "}
            <Link to="/complex">Complex</Link>

            <hr/>
        </div>
    );
};