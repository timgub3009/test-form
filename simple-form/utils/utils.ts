/**
 * Модуль экспортирует общие функции для работы с аккаунтами.
 */

import { Account } from "@/types";

/** Метод, генерирующий идентификатор аккаунта. */
export const generateAccountId = (): string => {
  return crypto.randomUUID();
};

/**
 * Метод, преобразующий строки в массив объектов `{text: элемент метки}`.
 * @param initialString - строка, содержащая элементы меток, разделенные точкой с запятой.
 * @returns массив объектов `{text: элемент метки}`.
 */
export const parseLabelString = (initialString: string): Account["label"] => {
  return initialString
    .split(";")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((text) => ({ text }));
};
