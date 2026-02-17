/** Словарь используемых в проекте текстовок. */
export const ruVoc = {
    LOCAL_TYPE: 'Локальная',
    LDAP_TYPE: 'LDAP',
    PLACEHOLDER: "Введите значение",
    PASS_PLACEHOLDER: 'Введите пароль',
    LOGIN_TITLE: 'Логин',
    LABEL_TITLE: 'Метки',
    PASS_TITLE: 'Пароль',
    TYPE_TITLE: 'Тип записи',
    LABEL_ERROR: (limit: number) => `Метка не должна превышать ${limit} символов`,
    LOGIN_ERROR: (limit: number) => `Логин не должен превышать ${limit} символов`,
    PASSWORD_ERROR: (limit: number) => `Пароль не должен превышать ${limit} символов`,
} as const;
