/**
 * Модуль экспортирует компонент AccountItem, который отображает и позволяет редактировать данные одного аккаунта, а также удалять его.
 */

"use client";

import type React from "react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { ruVoc } from "@/utils/vocabulary";
import { deleteAccount, updateAccount } from "@/store/accountSlice";
import { Account, AccountTypes } from "@/types";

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

  const [labelError, setLabelError] = useState<string | null>(null);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  /**
   * Метод, обновляющий инпут для метки.
   * Сохраняет в локальном состоянии строку, а при сохранении в слайсе она будет распарсена обратно в массив объектов.
   * @param event событие изменения инпута для метки.
   */
  const handleLabelChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setLabel(event.target.value);
  };

  /**
   * Метод, обновляющий тип аккаунта.
   * Если выбран LDAP, то также устанавливает пароль в null, так как для LDAP пароль не нужен.
   * @param event событие изменения выбора для типа аккаунта.
   */
  const handleTypeChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const value = event.target.value as Account["type"];
    setType(value);
    // NOTE: Соблюдаем условие, что если выбран LDAP, то password = null
    if (value === AccountTypes.LDAP) {
      setPassword(null);
    }
    saveChanges();
  };

  /**
   * Метод, обновляющий инпут для логина.
   * @param event событие изменения инпута для логина.
   */
  const handleLoginChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setLogin(event.target.value);
  };

  /**
   * Метод, обновляющий инпут для пароля.
   * @param event событие изменения инпута для пароля.
   */
  const handlePasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(event.target.value || null);
  };

  /**
   * Метод для удаления аккаунта.
   * Диспатчит действие deleteAccount с accountId текущего аккаунта.
   */
  const handleDelete = (): void => {
    dispatch(deleteAccount(account.accountId));
  };

  /**
   * Метод для валидации формы перед сохранением изменений.
   * @returns true, если форма валидна, иначе false.
   */
  const validateForm = (): boolean => {
    let valid = true;

    // NOTE: Для метки проверяем общую длину конкатенированной строки, так как в UI это один инпут.
    if (label.length > InputFieldLimits.LABEL) {
      setLabelError(ruVoc.LABEL_ERROR(InputFieldLimits.LABEL));
      valid = false;
    } else {
      setLabelError(null);
    }

    // NOTE: Для логина проверяем, что он не пустой и не превышает лимит символов.
    if (login.trim().length === 0) {
      setLoginError(ruVoc.LOGIN_REQUIRED);
      valid = false;
    } else if (login.length > InputFieldLimits.LOGIN) {
      setLoginError(ruVoc.LOGIN_ERROR(InputFieldLimits.LOGIN));
      valid = false;
    } else {
      setLoginError(null);
    }

    // NOTE: Для пароля проверяем только если тип аккаунта - LOCAL, так как для LDAP пароль не нужен.
    if (type === AccountTypes.LOCAL) {
      const pwd = password ?? "";
      if (pwd.trim().length === 0) {
        setPasswordError(ruVoc.PASSWORD_REQUIRED);
        valid = false;
      } else if (pwd.length > InputFieldLimits.PASSWORD) {
        setPasswordError(ruVoc.PASSWORD_ERROR(InputFieldLimits.PASSWORD));
        valid = false;
      } else {
        setPasswordError(null);
      }
    } else {
      setPasswordError(null);
    }

    return valid;
  };

  /** Метод для сохранения изменений аккаунта. */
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
          password: type === AccountTypes.LDAP ? null : password,
        },
      }),
    );
  };

  /** Базовый стиль для инпутов. */
  const inputBase =
    "w-full rounded border bg-white px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent";
  /** Базовый стиль для инпутов с ошибкой. */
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
            <p className="mt-1 text-sm text-red-500">{labelError}</p>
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
        {loginError && <p className="text-sm text-red-500">{loginError}</p>}
        {type === AccountTypes.LOCAL && (
          <div>
            <input
              type="password"
              placeholder={ruVoc.PASS_PLACEHOLDER}
              value={password ?? ""}
              onChange={handlePasswordChange}
              onBlur={saveChanges}
              className={`${inputBase} ${passwordError ? inputError : "border-slate-300"}`}
            />
            {passwordError && (
              <p className="mt-1 text-sm text-red-500">{passwordError}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
