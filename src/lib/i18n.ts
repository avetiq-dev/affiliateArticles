export const locales = ["hy", "ru", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "hy";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

type Dict = Record<string, string>;

const dictionaries: Record<Locale, Dict> = {
  hy: {
    siteName: "AnythingNeat",
    nav_home: "Գլխավոր",
    nav_categories: "Կատեգորիաներ",
    nav_privacy: "Գաղտնիության քաղաքականություն",
    footer_rights: "Բոլոր իրավունքները պաշտպանված են։",
    footer_privacy: "Գաղտնիության քաղաքականություն",
    read_more: "Կարդալ ավելին",
    all_categories: "Բոլոր կատեգորիաները",
    category: "Կատեգորիա",
    published_on: "Հրապարակվել է՝",
    ad_placeholder: "Գովազդ",
    ad_placeholder_sub: "Գովազդային տեղ (շուտով)",
    ad_close: "Փակել",
    no_articles: "Հոդվածներ չեն գտնվել։",
    back_home: "Վերադառնալ գլխավոր էջ",
    admin_login: "Մուտք ադմինի համար",
    username: "Օգտանուն",
    password: "Գաղտնաբառ",
    login: "Մուտք",
    privacy_title: "Գաղտնիության քաղաքականություն",
    gift_ideas: "Նվերների ցանկ",
  },
  ru: {
    siteName: "AnythingNeat",
    nav_home: "Главная",
    nav_categories: "Категории",
    nav_privacy: "Политика конфиденциальности",
    footer_rights: "Все права защищены.",
    footer_privacy: "Политика конфиденциальности",
    read_more: "Читать далее",
    all_categories: "Все категории",
    category: "Категория",
    published_on: "Опубликовано:",
    ad_placeholder: "Реклама",
    ad_placeholder_sub: "Рекламное место (скоро)",
    ad_close: "Закрыть",
    no_articles: "Статьи не найдены.",
    back_home: "Вернуться на главную",
    admin_login: "Вход в админ-панель",
    username: "Имя пользователя",
    password: "Пароль",
    login: "Войти",
    privacy_title: "Политика конфиденциальности",
    gift_ideas: "Список подарков",
  },
  en: {
    siteName: "AnythingNeat",
    nav_home: "Home",
    nav_categories: "Categories",
    nav_privacy: "Privacy Policy",
    footer_rights: "All rights reserved.",
    footer_privacy: "Privacy Policy",
    read_more: "Read more",
    all_categories: "All categories",
    category: "Category",
    published_on: "Published on:",
    ad_placeholder: "Advertisement",
    ad_placeholder_sub: "Ad space (coming soon)",
    ad_close: "Close",
    no_articles: "No articles found.",
    back_home: "Back to home",
    admin_login: "Admin login",
    username: "Username",
    password: "Password",
    login: "Log in",
    privacy_title: "Privacy Policy",
    gift_ideas: "Gift Ideas",
  },
};

export function t(locale: Locale, key: string): string {
  return dictionaries[locale][key] ?? dictionaries[defaultLocale][key] ?? key;
}

export function getDictionary(locale: Locale): Dict {
  return dictionaries[locale];
}
