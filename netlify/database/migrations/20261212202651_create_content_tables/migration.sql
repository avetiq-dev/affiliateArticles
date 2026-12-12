CREATE TABLE "Ad" (
	"id" text PRIMARY KEY,
	"imageUrl" text NOT NULL,
	"partnerUrl" text NOT NULL,
	"placement" text DEFAULT 'in_content' NOT NULL,
	"aspectRatio" text NOT NULL,
	"active" boolean DEFAULT true NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "Article" (
	"id" text PRIMARY KEY,
	"slug" text NOT NULL UNIQUE,
	"categoryId" text NOT NULL,
	"content" text NOT NULL,
	"published" boolean DEFAULT true NOT NULL,
	"showImages" boolean DEFAULT false NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "Category" (
	"id" text PRIMARY KEY,
	"slug" text NOT NULL UNIQUE,
	"translations" text NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "Visit" (
	"id" text PRIMARY KEY,
	"visitorId" text NOT NULL,
	"path" text NOT NULL,
	"locale" text NOT NULL,
	"ip" text NOT NULL,
	"country" text,
	"browser" text,
	"os" text,
	"deviceType" text,
	"referrer" text,
	"createdAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "Article" ADD CONSTRAINT "Article_categoryId_Category_id_fkey" FOREIGN KEY ("categoryId") REFERENCES "Category"("id");