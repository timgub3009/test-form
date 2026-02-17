/**
 * Модуль экспортирует компонент StoreProvider, который оборачивает приложение в Redux Provider для управления состоянием аккаунтов.
 */

"use client";

import { useEffect } from "react";
import { Provider, useStore } from "react-redux";
import { store } from "@/store";
import { rehydrateAccounts } from "@/store/accountSlice";
import type { Account } from "@/types";

const PERSIST_KEY = "accounts-state";

/** Восстанавливает учетные записи из localStorage после гидрации, чтобы избежать несовпадения серверного и клиентского HTML. */
function RehydrateAccounts() {
  /** Экземпляр Redux store. */
  const storeInstance = useStore();
  useEffect(() => {
    try {
      /** Полученные данные из localStorage. */
      const raw = localStorage.getItem(PERSIST_KEY);
      if (!raw) return;
      /** Распарсенные данные из localStorage. */
      const data = JSON.parse(raw) as { accounts: Account[] };
      // NOTE: Проверяем, что данные имеют ожидаемую структуру, и если да, то диспатчим действие для восстановления учеток в Redux store.
      if (Array.isArray(data?.accounts)) {
        storeInstance.dispatch(rehydrateAccounts(data.accounts));
      }
    } catch {}
  }, [storeInstance]);
  return null;
}

/** Компонент-обёртка для Redux Provider. */
export function StoreProvider({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <RehydrateAccounts />
      {children}
    </Provider>
  );
}
