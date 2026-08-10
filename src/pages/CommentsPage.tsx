import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../redux/store.ts";
import { commentActions } from "../redux/slices/CommentSlice.ts";
import type { IComment } from "../models/IComment.ts";
import { CommentComponent } from "../components/comment-component/CommentComponent.tsx";

// Компонент сторінки коментарів
export const CommentsPage = () => {

    // Отримуємо dispatch
    const dispatch = useAppDispatch();

    // Отримуємо коментарі зі store
    const comments = useAppSelector((state) => state.commentStoreSlice.comments);

    // Виконується після відкриття сторінки
    useEffect(() => {

        // Завантажуємо коментарі
        dispatch(commentActions.loadComments());

    }, []);

    // Виводимо коментарі
    return (
        <>
            {comments.map((comment: IComment) => (
                <CommentComponent
                    key={comment.id}
                    comment={comment}
                />
            ))}
        </>
    );
};