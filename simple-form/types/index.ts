interface Account {
    /** Метка в формате массива объектов `{text: элемент метки}` */
    label: { text: string }[];
    /** Тип записи. */
    type: 'local' | 'LDAP';
    /** Логин. */
    login: string;
    /** Пароль. */
    password: string | null;
}