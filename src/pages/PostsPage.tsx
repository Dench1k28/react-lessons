import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../redux/store.ts";
import { postAction } from "../redux/slices/PostSlice.ts";
import type { IPost } from "../models/IPost.ts";
import { PostComponent } from "../components/post-component/PostComponent.tsx";

// Компонент сторінки постів
export const PostsPage = () => {

    // Отримуємо dispatch
    const dispatch = useAppDispatch();

    // Отримуємо пости зі store
    const posts = useAppSelector((state) => state.postStoreSlice.posts);

    // Виконується після відкриття сторінки
    useEffect(() => {

        // Завантажуємо пости
        dispatch(postAction.loadPosts());

    }, []);

    // Виводимо пости
    return (
        <>
            {posts.map((post: IPost) => (
                <PostComponent
                    key={post.id}
                    post={post}
                />
            ))}
        </>
    );
};