ALTER TABLE `trips` ADD COLUMN `budget_currency` text DEFAULT 'IDR' NOT NULL;
--> statement-breakpoint
ALTER TABLE `trip_items` ADD COLUMN `kind` text DEFAULT 'activity' NOT NULL;
