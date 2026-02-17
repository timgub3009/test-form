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
      state.accounts.filter((acc) => acc.accountId !== action.payload);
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

      if (account.type === 'LDAP') {
        account.password = null;
      }
    },
  },
});

export const { addAccount, deleteAccount, updateAccount } = accountSlice.actions;
export default accountSlice.reducer;