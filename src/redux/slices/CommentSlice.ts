import type { IComment } from "../../models/IComment.ts";
import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { getAll } from "../../services/api.service.ts";

// Тип стану коментарів
type CommentSliceType = {
    comments: IComment[];
};

// Початковий стан
const initCommentSliceState: CommentSliceType = {
    comments: []
};

// Завантажуємо коментарі з API
const loadComments = createAsyncThunk(
    "loadComments",
    async (_, thunkAPI) => {

        // Отримуємо коментарі
        const comments = await getAll<IComment[]>("/comments");

        // Повертаємо їх у fulfilled
        return thunkAPI.fulfillWithValue(comments);
    }
);

// Створюємо slice коментарів
export const commentSlice = createSlice({
    name: "commentSlice",
    initialState: initCommentSliceState,
    reducers: {},

    // Обробляємо успішне завантаження
    extraReducers: builder =>
        builder.addCase(
            loadComments.fulfilled,
            (state, action: PayloadAction<IComment[]>) => {

                // Записуємо коментарі у store
                state.comments = action.payload;
            }
        )
});

// Експортуємо actions і loadComments
export const commentActions = {
    ...commentSlice.actions,
    loadComments
};