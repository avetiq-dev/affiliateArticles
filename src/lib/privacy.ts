import type { Locale } from "./i18n";

export const privacyContent: Record<Locale, { title: string; body: string[] }> = {
  hy: {
    title: "Գաղտնիության քաղաքականություն",
    body: [
      "Այս կայքն օգտագործում է cookie-ներ՝ այցելուների թվի հաշվառման և օգտվողի փորձը բարելավելու համար։",
      "Մենք հավաքում ենք հետևյալ տվյալները՝ IP հասցե, բրաուզերի և օպերացիոն համակարգի տեսակ, երկիր, այցելած էջեր և այցի ժամանակը։ Այս տվյալներն օգտագործվում են միայն վիճակագրական նպատակներով։",
      "Կայքում տեղադրված են գովազդային տեղեր, որոնք կարող են հղվել մեր այլ կայքերին։ Մենք չենք օգտագործում երրորդ կողմի գովազդային ցանցեր։",
      "Ձեր տվյալները չեն փոխանցվում երրորդ անձանց։ Եթե ունեք հարցեր, կարող եք կապվել մեզ հետ։",
    ],
  },
  ru: {
    title: "Политика конфиденциальности",
    body: [
      "Этот сайт использует файлы cookie для подсчёта посетителей и улучшения пользовательского опыта.",
      "Мы собираем следующие данные: IP-адрес, тип браузера и операционной системы, страну, посещённые страницы и время визита. Эти данные используются исключительно в статистических целях.",
      "На сайте размещены рекламные места, которые могут вести на другие наши сайты. Мы не используем сторонние рекламные сети.",
      "Ваши данные не передаются третьим лицам. Если у вас есть вопросы, вы можете связаться с нами.",
    ],
  },
  en: {
    title: "Privacy Policy",
    body: [
      "This website uses cookies to count visitors and improve the user experience.",
      "We collect the following data: IP address, browser and operating system type, country, visited pages, and visit time. This data is used solely for statistical purposes.",
      "The site contains ad placements that may link to our other websites. We do not use third-party ad networks.",
      "Your data is not shared with third parties. If you have any questions, you can contact us.",
    ],
  },
};
