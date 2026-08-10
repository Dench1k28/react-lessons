import { configureStore } from "@reduxjs/toolkit";
import { userSlice } from "./slices/UserSlice.ts";
import { postSlice } from "./slices/PostSlice.ts";
import { commentSlice } from "./slices/CommentSlice.ts";
import { useDispatch, useSelector } from "react-redux";

// Створюємо Redux store
export const store = configureStore({
    reducer: {

        // Store користувачів
        userStoreSlice: userSlice.reducer,

        // Store постів
        postStoreSlice: postSlice.reducer,

        // Store коментарів
        commentStoreSlice: commentSlice.reducer
    }
});

// Тип всього store
export type RootState = ReturnType<typeof store.getState>;

// Тип dispatch
export type AppDispatch = typeof store.dispatch;

// Типізований dispatch
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();

// Типізований selector
export const useAppSelector = useSelector.withTypes<RootState>();
