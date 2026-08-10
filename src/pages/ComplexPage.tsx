import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../redux/store.ts";
import { userActions } from "../redux/slices/UserSlice.ts";
import { postAction } from "../redux/slices/PostSlice.ts";
import { commentActions } from "../redux/slices/CommentSlice.ts";
import { ComplexComponent } from "../components/complex-component/ComplexComponent.tsx";

// Компонент комплексної сторінки
export const ComplexPage = () => {

    // Отримуємо dispatch
    const dispatch = useAppDispatch();

    // Отримуємо користувачів зі store
    const users = useAppSelector((state) => state.userStoreSlice.users);

    // Отримуємо пости зі store
    const posts = useAppSelector((state) => state.postStoreSlice.posts);

    // Отримуємо коментарі зі store
    const comments = useAppSelector((state) => state.commentStoreSlice.comments);

    // Перевіряємо наявність даних
    useEffect(() => {

        // Якщо користувачів немає - завантажуємо
        if (!users.length) {
            dispatch(userActions.loadUsers());
        }

        // Якщо постів немає - завантажуємо
        if (!posts.length) {
            dispatch(postAction.loadPosts());
        }

        // Якщо коментарів немає - завантажуємо
        if (!comments.length) {
            dispatch(commentActions.loadComments());
        }

    }, []);

    // Виводимо комплексні дані
    return (
        <div>
            {users.map((user) => (
                <ComplexComponent
                    key={user.id}
                    user={user}
                    posts={posts}
                    comments={comments}
                />
            ))}
        </div>
    );
};