import type { IPost } from "../../models/IPost.ts";
import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { getAll } from "../../services/api.service.ts";

// Тип стану постів
type PostSliceType = {
    posts: IPost[];
};

// Початковий стан
const initPostSliceState: PostSliceType = {
    posts: []
};

// Завантажуємо пости з API
const loadPosts = createAsyncThunk(
    "loadPosts",
    async (_, thunkAPI) => {

        // Отримуємо пости
        const posts = await getAll<IPost[]>("/posts");

        // Повертаємо їх у fulfilled
        return thunkAPI.fulfillWithValue(posts);
    }
);

// Створюємо slice постів
export const postSlice = createSlice({
    name: "postSlice",
    initialState: initPostSliceState,
    reducers: {},

    // Обробляємо успішне завантаження
    extraReducers: builder =>
        builder.addCase(
            loadPosts.fulfilled,
            (state, action: PayloadAction<IPost[]>) => {

                // Записуємо пости у store
                state.posts = action.payload;
            }
        )
});

// Експортуємо actions і loadPosts
export const postAction = {
    ...postSlice.actions,
    loadPosts
};