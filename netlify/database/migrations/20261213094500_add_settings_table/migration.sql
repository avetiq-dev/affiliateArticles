CREATE TABLE "Setting" (
	"id" text PRIMARY KEY DEFAULT 'singleton',
	"rewardedDelaySeconds" integer DEFAULT 5 NOT NULL,
	"rewardedScrollPercent" integer DEFAULT 50 NOT NULL
);
--> statement-breakpoint
INSERT INTO "Setting" ("id", "rewardedDelaySeconds", "rewardedScrollPercent") VALUES ('singleton', 5, 50);
