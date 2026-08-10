import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../redux/store.ts";
import { userActions } from "../redux/slices/UserSlice.ts";
import type { IUser } from "../models/IUser.ts";
import { UserComponent } from "../components/user-component/UserComponent.tsx";

// Компонент сторінки користувачів
export const UsersPage = () => {

    // Отримуємо dispatch
    const dispatch = useAppDispatch();

    // Отримуємо користувачів зі store
    const users = useAppSelector((state) => state.userStoreSlice.users);

    // Виконується після відкриття сторінки
    useEffect(() => {

        // Завантажуємо користувачів
        dispatch(userActions.loadUsers());

    }, []);

    // Виводимо користувачів
    return (
        <>
            {users.map((user: IUser) => (
                <UserComponent
                    key={user.id}
                    user={user}
                />
            ))}
        </>
    );
};