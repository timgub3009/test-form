/** Словарь используемых в проекте текстовок. */
export const ruVoc = {
  FORM_TITLE: "Учетные записи",
  LOCAL_TYPE: "Локальная",
  LDAP_TYPE: "LDAP",
  PLACEHOLDER: "Введите значение",
  PASS_PLACEHOLDER: "Введите пароль",
  LOGIN_TITLE: "Логин",
  LABEL_TITLE: "Метки",
  PASS_TITLE: "Пароль",
  TYPE_TITLE: "Тип записи",
  LABEL_ERROR: (limit: number) => `Метка не должна превышать ${limit} символов`,
  LOGIN_REQUIRED: "Введите логин",
  LOGIN_ERROR: (limit: number) => `Логин не должен превышать ${limit} символов`,
  PASSWORD_REQUIRED: "Введите пароль",
  PASSWORD_ERROR: (limit: number) =>
    `Пароль не должен превышать ${limit} символов`,
  HINT: 'Для указания нескольких меток для одной пары логин/пароль используйте разделитель ";". Например: "метка1;метка2;метка3".',
  ADD_BTN: "Добавить учетную запись",
} as const;
