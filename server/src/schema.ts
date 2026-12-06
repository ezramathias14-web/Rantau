// Drizzle schema for RANTAU.
//
// User-owned records only: trips the user plans, the itinerary items inside
// them, destinations the user saves, and newsletter signups. The destination
// catalog itself is fixed editorial content and lives in the client.

import { integer, real, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const users = sqliteTable("users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  displayName: text("display_name").notNull().default("Penjelajah RANTAU"),
  email: text("email").unique(),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const countries = sqliteTable("countries", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  code: text("code").notNull().unique(),
  name: text("name").notNull(),
  nameEn: text("name_en").notNull(),
  continent: text("continent").notNull(),
  capital: text("capital").notNull().default(""),
});

export const regions = sqliteTable("regions", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  countryCode: text("country_code").notNull(),
  continent: text("continent").notNull(),
});

export const destinations = sqliteTable("destinations", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  type: text("type").notNull().default("city"),
  city: text("city").notNull().default(""),
  region: text("region").notNull().default(""),
  country: text("country").notNull().default(""),
  countryCode: text("country_code").notNull().default(""),
  continent: text("continent").notNull().default("asia"),
  lat: real("lat").notNull().default(0),
  lng: real("lng").notNull().default(0),
  description: text("description").notNull().default(""),
  popularity: integer("popularity").notNull().default(50),
  featured: integer("featured").notNull().default(0),
  editorialSlug: text("editorial_slug"),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const destinationAliases = sqliteTable("destination_aliases", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  destinationId: integer("destination_id").notNull(),
  alias: text("alias").notNull(),
  normalizedAlias: text("normalized_alias").notNull(),
});

export const trips = sqliteTable("trips", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  userId: integer("user_id").notNull().default(1),
  name: text("name").notNull(),
  destinationSlug: text("destination_slug"),
  startDate: text("start_date"),
  endDate: text("end_date"),
  budgetIdr: integer("budget_idr"),
  budgetCurrency: text("budget_currency").notNull().default("IDR"),
  notes: text("notes").notNull().default(""),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const tripItems = sqliteTable("trip_items", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  tripId: integer("trip_id").notNull(),
  day: integer("day").notNull(),
  kind: text("kind", {
    enum: ["activity", "transport", "stay", "food"],
  })
    .notNull()
    .default("activity"),
  timeLabel: text("time_label").notNull().default(""),
  title: text("title").notNull(),
  place: text("place").notNull().default(""),
  notes: text("notes").notNull().default(""),
  position: integer("position").notNull().default(0),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const savedDestinations = sqliteTable("saved_destinations", {
  slug: text("slug").primaryKey(),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const newsletterSubscribers = sqliteTable("newsletter_subscribers", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  email: text("email").notNull().unique(),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});
