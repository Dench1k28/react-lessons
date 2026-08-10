import type { FC } from "react";
import type { IComment } from "../../models/IComment.ts";

// Тип props компонента
type Props = {
    comment: IComment;
};

// Компонент одного коментаря
export const CommentComponent: FC<Props> = ({ comment }) => {

    // Виводимо один коментар
    return (
        <div>
            {comment.id} - {comment.name}
        </div>
    );
};