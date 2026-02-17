"use client";

import type React from "react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { ruVoc } from "@/utils/vocabulary";
import { deleteAccount, updateAccount } from "@/store/accountSlice";

/** Интерфейс для пропсов одного аккаунта. */
interface AccountItemProps {
    account: Account;
}

/** Лимиты на ввод символов в поля. */
const InputFieldLimits = {
    /** Метка. */
    LABEL: 50,
    /** Логин. */
    LOGIN: 100,
    /** Пароль. */
    PASSWORD: 100,
} as const;

const AccountTypes = {
    LOCAL: 'local',
    LDAP: 'LDAP'
} as const;

export const AccountItem: React.FC<AccountItemProps> = ({ account }) => {
    const dispatch = useDispatch();
    /** Одна большая конкатенированная строка через разделитель `;`. */
    const concatenatedLabel = account.label.map((l) => l.text).join("; ");
    const [label, setLabel] = useState<string>(concatenatedLabel);
    const [type, setType] = useState<Account["type"]>(account.type);
    const [login, setLogin] = useState<Account["login"]>(account.login);
    const [password, setPassword] = useState<Account["password"]>(
        account.password || null,
    );

    const [labelError, setLabelError] = useState<boolean>(false);
    const [loginError, setLoginError] = useState<boolean>(false);
    const [passwordError, setPasswordError] = useState<boolean>(false);

    const handleLabelChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setLabel(event.target.value);
    };

    const handleTypeChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        const value = event.target.value as Account["type"];
        setType(value);
        // NOTE: Соблюдаем условие, что если выбран LDAP, то password = null
        if (value === AccountTypes.LDAP) {
            setPassword(null);
        }
        saveChanges();
    };

    const handleLoginChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setLogin(event.target.value);
    };

    const handlePasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setPassword(event.target.value || null);
    };

    const handleDelete = (): void => {
        dispatch(deleteAccount(account.accountId));
    };

    /** Метод, валидирующий введенные/выбранные данные при создании/редактировании аккаунта. */
    const validateForm = (): boolean => {
        /** Объект с ошибками валидации. */
        const errors = {
            /** Отражен статус как required field + ограничение. */
            login: login.trim().length === 0 || login.length > InputFieldLimits.LOGIN,
            /** Отражен статус как required field при выборе типа "Локальная" + ограничение. */
            password:
                (type === "local" && password?.trim().length === 0 && password.length > InputFieldLimits.PASSWORD) ||
                (password !== null),
            /** Отражено ограничение. */
            label: label.length > InputFieldLimits.LABEL,
        };

        setLoginError(errors.login);
        setPasswordError(errors.password);
        setLabelError(errors.label);

        // NOTE: чтобы не дать сохранить форму, если хотя бы одно поле с ошибкой валидации.
        return !Object.values(errors).some(Boolean);
    };

    const saveChanges = () => {
        if (!validateForm()) {
            return;
        }

        dispatch(
            updateAccount({
                accountId: account.accountId,
                updates: {
                    // NOTE: передаем длинную конкатенированную строку, парсим ее в слайсе
                    label: label as unknown as Account["label"],
                    type,
                    login: login.trim(),
                    password: type === "LDAP" ? null : password,
                },
            }),
        );
    };

    const inputBase = "w-full rounded border bg-white px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent";
    const inputError = "border-red-400 focus:ring-red-400";

    return (
        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <div className="space-y-3">
                <div>
                    <input
                        type="text"
                        placeholder={ruVoc.PLACEHOLDER}
                        value={label}
                        onChange={handleLabelChange}
                        onBlur={saveChanges}
                        className={`${inputBase} ${labelError ? inputError : "border-slate-300"}`}
                    />
                    {labelError && (
                        <p className="mt-1 text-sm text-red-500">
                            {ruVoc.LABEL_ERROR(InputFieldLimits.LABEL)}
                        </p>
                    )}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                    <select
                        value={type}
                        onChange={handleTypeChange}
                        className="rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
                    >
                        <option value={AccountTypes.LOCAL}>{ruVoc.LOCAL_TYPE}</option>
                        <option value={AccountTypes.LDAP}>{ruVoc.LDAP_TYPE}</option>
                    </select>
                    <input
                        type="text"
                        placeholder={ruVoc.PLACEHOLDER}
                        value={login}
                        onChange={handleLoginChange}
                        onBlur={saveChanges}
                        className={`${inputBase} flex-1 min-w-0 ${loginError ? inputError : "border-slate-300"}`}
                    />
                    <button
                        type="button"
                        onClick={handleDelete}
                        className="rounded px-3 py-2 text-sm text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-colors"
                    >
                        Удалить
                    </button>
                </div>
                {loginError && (
                    <p className="text-sm text-red-500">
                        {ruVoc.LOGIN_ERROR(InputFieldLimits.LOGIN)}
                    </p>
                )}
                {type === AccountTypes.LOCAL && (
                    <div>
                        <input
                            type="password"
                            placeholder={ruVoc.PASS_PLACEHOLDER}
                            value={password as string}
                            onChange={handlePasswordChange}
                            onBlur={saveChanges}
                            className={`${inputBase} ${passwordError ? inputError : "border-slate-300"}`}
                        />
                        {passwordError && (
                            <p className="mt-1 text-sm text-red-500">
                                {ruVoc.PASSWORD_ERROR(InputFieldLimits.PASSWORD)}
                            </p>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};