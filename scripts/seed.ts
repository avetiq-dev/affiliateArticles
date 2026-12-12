import { eq } from "drizzle-orm";
import { db } from "../db";
import { categories, articles } from "../db/schema";
import seedData from "./seedData.json";

async function main() {
  for (const category of seedData.categories) {
    const [existingCategory] = await db
      .select()
      .from(categories)
      .where(eq(categories.slug, category.slug))
      .limit(1);

    const createdCategory = existingCategory
      ? (
          await db
            .update(categories)
            .set({ translations: JSON.stringify(category.translations) })
            .where(eq(categories.id, existingCategory.id))
            .returning()
        )[0]
      : (
          await db
            .insert(categories)
            .values({
              slug: category.slug,
              translations: JSON.stringify(category.translations),
            })
            .returning()
        )[0];

    for (const article of category.articles) {
      const [existingArticle] = await db
        .select()
        .from(articles)
        .where(eq(articles.slug, article.slug))
        .limit(1);

      if (existingArticle) {
        await db
          .update(articles)
          .set({
            categoryId: createdCategory.id,
            content: JSON.stringify(article.content),
          })
          .where(eq(articles.id, existingArticle.id));
      } else {
        await db.insert(articles).values({
          slug: article.slug,
          categoryId: createdCategory.id,
          content: JSON.stringify(article.content),
          published: true,
        });
      }
    }
  }

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
