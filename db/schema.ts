import { createId } from "@paralleldrive/cuid2";
import {
  boolean,
  pgTable,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

export const categories = pgTable("Category", {
  id: text("id").primaryKey().$defaultFn(() => createId()),
  slug: text("slug").notNull().unique(),
  translations: text("translations").notNull(),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
});

export const articles = pgTable("Article", {
  id: text("id").primaryKey().$defaultFn(() => createId()),
  slug: text("slug").notNull().unique(),
  categoryId: text("categoryId")
    .notNull()
    .references(() => categories.id),
  content: text("content").notNull(),
  published: boolean("published").notNull().default(true),
  showImages: boolean("showImages").notNull().default(false),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt")
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export const ads = pgTable("Ad", {
  id: text("id").primaryKey().$defaultFn(() => createId()),
  imageUrl: text("imageUrl").notNull(),
  partnerUrl: text("partnerUrl").notNull(),
  placement: text("placement").notNull().default("in_content"),
  aspectRatio: text("aspectRatio").notNull(),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
});

export const visits = pgTable("Visit", {
  id: text("id").primaryKey().$defaultFn(() => createId()),
  visitorId: text("visitorId").notNull(),
  path: text("path").notNull(),
  locale: text("locale").notNull(),
  ip: text("ip").notNull(),
  country: text("country"),
  browser: text("browser"),
  os: text("os"),
  deviceType: text("deviceType"),
  referrer: text("referrer"),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
});
