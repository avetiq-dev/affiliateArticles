CREATE TABLE "AdClick" (
	"id" text PRIMARY KEY,
	"adId" text NOT NULL,
	"placement" text,
	"visitorId" text,
	"locale" text,
	"sourcePath" text,
	"ip" text NOT NULL,
	"country" text,
	"browser" text,
	"os" text,
	"deviceType" text,
	"inApp" boolean DEFAULT false NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "AdClick_adId_idx" ON "AdClick" ("adId");--> statement-breakpoint
CREATE INDEX "AdClick_createdAt_idx" ON "AdClick" ("createdAt");