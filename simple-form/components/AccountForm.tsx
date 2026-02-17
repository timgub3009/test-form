"use client";

import type React from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/store";
import { addAccount } from "@/store/accountSlice";
import { AccountItem } from "./AccountItem";

export const AccountForm: React.FC = () => {
    const dispatch = useDispatch();
    const accounts = useSelector((state: RootState) => state.accounts.accounts);

    const handleAddAcc = () => {
        dispatch(addAccount())
    }

    return (
        <div className="space-y-6">
            <p className="text-sm text-slate-500">
                Для указания нескольких меток для одной пары логин/пароль используйте разделитель <span className="font-mono text-slate-600">;</span>
            </p>
            <button
                type="button"
                onClick={handleAddAcc}
                className="rounded-lg bg-slate-700 px-4 py-2 text-sm font-medium text-white hover:bg-slate-600 transition-colors"
            >
                Добавить аккаунт
            </button>
            <div className="space-y-4">
                {accounts.map((account) => (
                    <AccountItem key={account.accountId} account={account} />
                ))}
            </div>
        </div>
    );
};