CREATE TABLE "Ad" (
	"id" text PRIMARY KEY NOT NULL,
	"imageUrl" text NOT NULL,
	"partnerUrl" text NOT NULL,
	"placement" text DEFAULT 'in_content' NOT NULL,
	"aspectRatio" text NOT NULL,
	"active" boolean DEFAULT true NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "Article" (
	"id" text PRIMARY KEY NOT NULL,
	"slug" text NOT NULL,
	"categoryId" text NOT NULL,
	"content" text NOT NULL,
	"published" boolean DEFAULT true NOT NULL,
	"showImages" boolean DEFAULT false NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "Article_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "Category" (
	"id" text PRIMARY KEY NOT NULL,
	"slug" text NOT NULL,
	"translations" text NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "Category_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "Visit" (
	"id" text PRIMARY KEY NOT NULL,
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
ALTER TABLE "Article" ADD CONSTRAINT "Article_categoryId_Category_id_fk" FOREIGN KEY ("categoryId") REFERENCES "public"."Category"("id") ON DELETE no action ON UPDATE no action;