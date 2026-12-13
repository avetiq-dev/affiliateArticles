import type { Locale } from "./i18n";

export type ArticleSection = {
  subtitle: string;
  text: string;
};

export type ArticleItem = {
  name: string;
  description: string;
};

export type ArticleLocaleContent = {
  title: string;
  subtitle?: string;
  intro: string;
  sections: ArticleSection[]; // expect 4 entries
  items?: ArticleItem[]; // optional list of named items (e.g. gift ideas), each with its own image
};

export type ArticleImages = {
  cover: string;
  sections: string[]; // expect 4 entries, aligned with sections above
  items?: string[]; // aligned by index with items above (shared across locales)
};

export type ArticleContent = Record<Locale, ArticleLocaleContent> & {
  images?: ArticleImages;
};

export type CategoryTranslations = Record<Locale, { name: string }>;

export function parseArticleContent(raw: string): ArticleContent {
  return JSON.parse(raw);
}

export function emptyArticleImages(): ArticleImages {
  return { cover: "", sections: ["", "", "", ""], items: [] };
}

export function emptyArticleContent(): ArticleContent {
  const empty = (): ArticleLocaleContent => ({
    title: "",
    intro: "",
    sections: [
      { subtitle: "", text: "" },
      { subtitle: "", text: "" },
      { subtitle: "", text: "" },
      { subtitle: "", text: "" },
    ],
    items: [],
  });
  return { hy: empty(), ru: empty(), en: empty(), images: emptyArticleImages() };
}

export function parseCategoryTranslations(raw: string): CategoryTranslations {
  return JSON.parse(raw);
}
