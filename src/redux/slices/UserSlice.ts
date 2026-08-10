import type { IUser } from "../../models/IUser.ts";
import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { getAll } from "../../services/api.service.ts";

// Тип стану користувачів
type UserSliceType = {
    users: IUser[];
};

// Початковий стан
const initUserSliceState: UserSliceType = {
    users: []
};

// Завантажуємо користувачів з API
const loadUsers = createAsyncThunk(
    "loadUsers",
    async (_, thunkAPI) => {

        // Отримуємо користувачів
        const users = await getAll<IUser[]>("/users");

        // Повертаємо їх у fulfilled
        return thunkAPI.fulfillWithValue(users);
    }
);

// Створюємо slice користувачів
export const userSlice = createSlice({
    name: "userSlice",
    initialState: initUserSliceState,
    reducers: {},

    // Обробляємо успішне завантаження
    extraReducers: builder =>
        builder.addCase(
            loadUsers.fulfilled,
            (state, action: PayloadAction<IUser[]>) => {

                // Записуємо користувачів у store
                state.users = action.payload;
            }
        )
});

// Експортуємо actions і loadUsers
export const userActions = {
    ...userSlice.actions,
    loadUsers
};