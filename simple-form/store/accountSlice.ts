/**
 * Модуль экспортирует слайс для управления состоянием аккаунтов в Redux.
 * Содержит действия для добавления, удаления и обновления аккаунтов.
 */

import { Account, AccountTypes } from "@/types";
import { generateAccountId, parseLabelString } from "@/utils/utils";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

/** Интерфейс для состояния аккаунтов. */
interface AccountsState {
  accounts: Account[];
}

/** Начальное состояние аккаунтов. */
const initialState: AccountsState = {
  accounts: [],
};

/** Слайс для аккаунтов. */
export const accountSlice = createSlice({
  name: "accounts",
  initialState,
  reducers: {
    /** Добавление нового аккаунта. */
    addAccount: (state) => {
      const newAccount: Account = {
        accountId: generateAccountId(),
        label: [],
        type: "local",
        login: "",
        password: "",
      };
      state.accounts.push(newAccount);
    },
    /** Удаление аккаунта. */
    deleteAccount: (state, action: PayloadAction<string>) => {
      state.accounts = state.accounts.filter(
        (acc) => acc.accountId !== action.payload,
      );
    },
    /** Восстановление аккаунтов из localStorage после гидрации (только на клиенте). */
    rehydrateAccounts: (state, action: PayloadAction<Account[]>) => {
      state.accounts = action.payload;
    },
    /** Обновление аккаунта. */
    updateAccount: (
      state,
      action: PayloadAction<{ accountId: string; updates: Partial<Account> }>,
    ) => {
      const { accountId, updates } = action.payload;
      const account = state.accounts.find((acc) => acc.accountId === accountId);
      if (!account) return;

      const { label, ...rest } = updates;

      // NOTE: Мерджим изменения без метки - её обрабатываем отдельно.
      Object.assign(account, rest);

      if (typeof label === "string") {
        account.label = parseLabelString(label);
      } else if (Array.isArray(label)) {
        account.label = label;
      }

      if (account.type === AccountTypes.LDAP) {
        account.password = null;
      }
    },
  },
});

export const { addAccount, deleteAccount, updateAccount, rehydrateAccounts } =
  accountSlice.actions;
export default accountSlice.reducer;
