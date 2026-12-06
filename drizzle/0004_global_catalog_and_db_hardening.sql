CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  display_name TEXT NOT NULL DEFAULT 'Penjelajah RANTAU',
  email TEXT UNIQUE,
  created_at INTEGER NOT NULL
);
--> statement-breakpoint
INSERT INTO users (id, display_name, email, created_at) VALUES (1, 'Penjelajah RANTAU', NULL, 0);
--> statement-breakpoint
CREATE TABLE countries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  name_en TEXT NOT NULL,
  continent TEXT NOT NULL,
  capital TEXT NOT NULL DEFAULT ''
);
--> statement-breakpoint
CREATE TABLE regions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  country_code TEXT NOT NULL,
  continent TEXT NOT NULL,
  UNIQUE(name, country_code)
);
--> statement-breakpoint
CREATE TABLE destinations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  type TEXT NOT NULL DEFAULT 'city',
  city TEXT NOT NULL DEFAULT '',
  region TEXT NOT NULL DEFAULT '',
  country TEXT NOT NULL DEFAULT '',
  country_code TEXT NOT NULL DEFAULT '',
  continent TEXT NOT NULL DEFAULT 'asia',
  lat REAL NOT NULL DEFAULT 0,
  lng REAL NOT NULL DEFAULT 0,
  description TEXT NOT NULL DEFAULT '',
  popularity INTEGER NOT NULL DEFAULT 50,
  featured INTEGER NOT NULL DEFAULT 0,
  editorial_slug TEXT,
  created_at INTEGER NOT NULL DEFAULT 0
);
--> statement-breakpoint
CREATE TABLE destination_aliases (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  destination_id INTEGER NOT NULL,
  alias TEXT NOT NULL,
  normalized_alias TEXT NOT NULL
);
--> statement-breakpoint
CREATE INDEX idx_destinations_name ON destinations(name);
--> statement-breakpoint
CREATE INDEX idx_destinations_city ON destinations(city);
--> statement-breakpoint
CREATE INDEX idx_destinations_country_code ON destinations(country_code);
--> statement-breakpoint
CREATE INDEX idx_destinations_region ON destinations(region);
--> statement-breakpoint
CREATE INDEX idx_destinations_continent ON destinations(continent);
--> statement-breakpoint
CREATE INDEX idx_destinations_popularity ON destinations(popularity);
--> statement-breakpoint
CREATE INDEX idx_destinations_featured ON destinations(featured);
--> statement-breakpoint
CREATE INDEX idx_aliases_normalized ON destination_aliases(normalized_alias);
--> statement-breakpoint
CREATE INDEX idx_aliases_destination ON destination_aliases(destination_id);
--> statement-breakpoint
CREATE INDEX idx_countries_name ON countries(name);
--> statement-breakpoint
CREATE INDEX idx_countries_name_en ON countries(name_en);
--> statement-breakpoint
CREATE INDEX idx_regions_country ON regions(country_code);
--> statement-breakpoint
CREATE INDEX idx_trip_items_trip ON trip_items(trip_id);
--> statement-breakpoint
ALTER TABLE trips ADD COLUMN user_id INTEGER NOT NULL DEFAULT 1;
--> statement-breakpoint
CREATE INDEX idx_trips_user ON trips(user_id);
--> statement-breakpoint
CREATE VIRTUAL TABLE destination_search USING fts5(destination_id UNINDEXED, name, aliases, city, region, country, description);
