/**
 * Модуль содержит типы и интерфейсы, используемые в проекте.
 */

/** Интерфейс для сущности Аккаунта. */
export interface Account {
  /** Уникальный идентификатор аккаунта. */
  accountId: string;
  /** Метка в формате массива объектов `{text: элемент метки}` */
  label: { text: string }[];
  /** Тип записи. */
  type: "local" | "LDAP";
  /** Логин. */
  login: string;
  /** Пароль. */
  password: string | null;
}

/** Типы акканутов. */
export const AccountTypes = {
  LOCAL: "local",
  LDAP: "LDAP",
} as const;
