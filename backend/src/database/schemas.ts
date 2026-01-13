import { sql } from "drizzle-orm";
import { text } from "drizzle-orm/pg-core";
import { integer } from "drizzle-orm/pg-core";
import { serial } from "drizzle-orm/pg-core";
import { varchar } from "drizzle-orm/pg-core";
import { timestamp } from "drizzle-orm/pg-core";
import { uuid } from "drizzle-orm/pg-core";
import { pgTable } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: uuid().primaryKey().notNull().defaultRandom(),
  bio: text(),
  name: text().notNull(),
  content: text(),
  surname: text().notNull(),
  email: text().unique().notNull(),
  passwordHash: text().notNull(),
  email_verified_at: timestamp("email_verified_at", { withTimezone: true }),
  status: varchar("status", { length: 20 }).notNull().default("pending"),
  created_at: timestamp("created_at", { withTimezone: true })
    .notNull()
    .default(sql`NOW()`),
});

export const poll_answered = pgTable("poll_answered", {
  id: uuid().primaryKey().notNull().defaultRandom(),
  user_id: uuid("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull(),
  voted_option: text(),
  poll_id: uuid("poll_id")
    .references(() => polls.id, { onDelete: "cascade" })
    .notNull(),
  created_at: timestamp("created_at", { withTimezone: true })
    .notNull()
    .default(sql`NOW()`),
});

export const tokens_validation = pgTable("tokens_validation", {
  id: uuid().primaryKey().notNull().defaultRandom(),
  user_id: uuid("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull(),
  token_hash: text().notNull(),
  type: text().notNull().default("VERIFY_EMAIL"),
  expires_at: timestamp("expires_at", { withTimezone: true }).notNull(),
  used_at: timestamp("used_at", { withTimezone: true }),
});

export const polls = pgTable("polls", {
  id: uuid().primaryKey().notNull().defaultRandom(),
  name_author: text().notNull(),
  user_id: uuid("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull(),
  title: text().notNull(),
  description: text(),
  category: text().notNull(),
  winner: text(),
  image: text(),
  votes: integer().notNull().default(0),
  response: text(),
  status: text().notNull().default("closed"),
  created_at: timestamp("created_at", { withTimezone: true })
    .notNull()
    .default(sql`NOW()`),
  expires_at: timestamp("expires_at", { withTimezone: true }).notNull(),
});

export const option_polls = pgTable("option_polls", {
  id: serial("id").primaryKey(),
  poll_id: uuid("poll_id")
    .references(() => polls.id, { onDelete: "cascade" })
    .notNull(),
  text: text().notNull(),
  voted_option: integer().default(0),
});

export const comments = pgTable("comments", {
  id: uuid().primaryKey().notNull().defaultRandom(),
  user_id: uuid("user_id")
    .references(() => users.id)
    .notNull(),
  parent_id: uuid("parent_id").references(() => users.id),
  poll_id: uuid("poll_id")
    .references(() => polls.id, { onDelete: "cascade" })
    .notNull(),
  surname: text().notNull(),
  text: text().notNull(),
  likes: integer().default(0),
  created_at: timestamp("created_at", { withTimezone: true })
    .notNull()
    .default(sql`NOW()`),
});
