import type { FC } from "react";
import type { IPost } from "../../models/IPost.ts";

// Тип props компонента
type Props = {
    post: IPost;
};

// Компонент одного поста
export const PostComponent: FC<Props> = ({ post }) => {

    // Виводимо один пост
    return (
        <div>
            {post.id} - {post.title}
        </div>
    );
};