-- Move "10 Real Ways to Make Money from Home" into Finance, remove the Work and Income category
UPDATE "Article" SET "categoryId" = 'cmxjj5t8w000lfhd4mmoi6ziq' WHERE "slug" = 'earn-money-from-home';
--> statement-breakpoint
DELETE FROM "Category" WHERE "slug" = 'work-and-income';
