/**
 * Модуль экспортирует Redux store и его типы.
 */

import { configureStore } from "@reduxjs/toolkit";
import accountReducer from "./accountSlice";

/** Ключ для сохранения состояния аккаунтов в localStorage. */
const PERSIST_KEY = "accounts-state" as const;

/** Redux store для управления состоянием аккаунтов. На сервере и при первом рендере на клиенте состояние пустое; восстановление из localStorage выполняется после гидрации в StoreProvider. */
export const store = configureStore({
  reducer: {
    accounts: accountReducer,
  },
});

// NOTE: Подписываемся на изменения store и сохраняем состояние аккаунтов в localStorage при каждом обновлении.
store.subscribe(() => {
  // NOTE: Проверяем, что код выполняется на клиенте, так как localStorage недоступен на сервере.
  if (typeof window === "undefined") return;
  const state = store.getState();
  try {
    localStorage.setItem(
      PERSIST_KEY,
      JSON.stringify({ accounts: state.accounts.accounts }),
    );
  } catch {}
});

/** Тип для корневого состояния Redux store. */
export type RootState = ReturnType<typeof store.getState>;
/** Тип для диспетчера Redux store. */
export type AppDispatch = typeof store.dispatch;
