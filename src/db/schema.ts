import { pgTable, serial, text, varchar, integer, timestamp, boolean } from "drizzle-orm/pg-core";

// Songs table - stores all devotional songs
export const songs = pgTable("songs", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  artist: varchar("artist", { length: 255 }).notNull(),
  youtubeId: varchar("youtube_id", { length: 50 }).notNull(),
  category: varchar("category", { length: 100 }).notNull(), // "indresh-upadhyay", "chitra-vichitra", "radha-rani-bhajan"
  mood: varchar("mood", { length: 100 }), // "devotional", "romantic", "celebratory", "meditative"
  duration: varchar("duration", { length: 20 }),
  thumbnailUrl: text("thumbnail_url"),
  lyrics: text("lyrics"),
  description: text("description"),
  playCount: integer("play_count").default(0),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// Favorites - tracks user favorites (using session-based approach)
export const favorites = pgTable("favorites", {
  id: serial("id").primaryKey(),
  sessionId: varchar("session_id", { length: 100 }).notNull(),
  songId: integer("song_id").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Play history - tracks what was played
export const playHistory = pgTable("play_history", {
  id: serial("id").primaryKey(),
  songId: integer("song_id").notNull(),
  playedAt: timestamp("played_at").defaultNow(),
});

export type Song = typeof songs.$inferSelect;
export type NewSong = typeof songs.$inferInsert;
export type Favorite = typeof favorites.$inferSelect;
export type PlayHistoryEntry = typeof playHistory.$inferSelect;
