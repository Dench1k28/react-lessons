import type { FC } from "react";
import type { IUser } from "../../models/IUser.ts";

// Тип props компонента
type Props = {
    user: IUser;
};

// Компонент одного користувача
export const UserComponent: FC<Props> = ({ user }) => {

    // Виводимо одного користувача
    return (
        <div>
            {user.id} - {user.name}
        </div>
    );
};