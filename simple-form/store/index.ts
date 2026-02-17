import { configureStore } from "@reduxjs/toolkit";
import accountReducer from "./accountSlice";

export const store = configureStore({
  reducer: {
    accounts: accountReducer,
  },
});

// NOTE: экспортируем типы для использования в AccountForm.
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;