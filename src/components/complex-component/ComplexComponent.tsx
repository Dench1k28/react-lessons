import type { FC } from "react";
import type { IUser } from "../../models/IUser.ts";
import type { IPost } from "../../models/IPost.ts";
import type { IComment } from "../../models/IComment.ts";

// Тип props компонента
type Props = {
    user: IUser;
    posts: IPost[];
    comments: IComment[];
};

// Компонент для одного користувача з його постами і коментарями
export const ComplexComponent: FC<Props> = ({
                                                user,
                                                posts,
                                                comments
                                            }) => {

    // Виводимо користувача, його пости і коментарі
    return (
        <div>

            <h2>{user.name}</h2>

            {posts
                .filter((post) => post.userId === user.id)
                .map((post) => (
                    <div key={post.id}>

                        <h3>{post.title}</h3>

                        {comments
                            .filter((comment) => comment.postId === post.id)
                            .map((comment) => (
                                <p key={comment.id}>
                                    {comment.name}
                                </p>
                            ))}

                    </div>
                ))}

        </div>
    );
};