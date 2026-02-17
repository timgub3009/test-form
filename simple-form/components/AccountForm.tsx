/**
 * Модуль экспортирует компонент формы для управления аккаунтами.
 */

"use client";

import type React from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/store";
import { addAccount } from "@/store/accountSlice";
import { AccountItem } from "./AccountItem";
import { ruVoc } from "@/utils/vocabulary";

export const AccountForm: React.FC = () => {
  const dispatch = useDispatch();
  /** Аккаунты из состояния Redux. */
  const accounts = useSelector((state: RootState) => state.accounts.accounts);

  /** Метод, добавляющий новый аккаунт. */
  const handleAddAcc = () => {
    dispatch(addAccount());
  };

  return (
    <div className="space-y-6">
      <p className="text-sm text-slate-500">{ruVoc.HINT}</p>
      <button
        type="button"
        onClick={handleAddAcc}
        className="rounded-lg bg-slate-700 px-4 py-2 text-sm font-medium text-white hover:bg-slate-600 transition-colors"
      >
        {ruVoc.ADD_BTN}
      </button>
      <div className="space-y-4">
        {accounts.map((account) => (
          <AccountItem key={account.accountId} account={account} />
        ))}
      </div>
    </div>
  );
};
