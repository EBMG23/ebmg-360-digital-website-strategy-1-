import {
  boolean,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

/**
 * LEADS — capturados por EBMG Bot 360 (texto/voz), formulario web o clics a WhatsApp.
 */
export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 160 }).notNull().default("Sin nombre"),
  contact: varchar("contact", { length: 220 }).notNull().default("Sin dato"),
  service: varchar("service", { length: 80 }).notNull().default("general"),
  needs: text("needs").notNull().default(""),
  source: varchar("source", { length: 40 }).notNull().default("web"),
  channel: varchar("channel", { length: 40 }).notNull().default("chat"),
  stage: varchar("stage", { length: 40 }).notNull().default("nuevo"),
  score: integer("score").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/**
 * CHAT MESSAGES — historial completo del asistente para auditoría y re-entrenamiento.
 */
export const chatMessages = pgTable("chat_messages", {
  id: serial("id").primaryKey(),
  sessionId: varchar("session_id", { length: 80 }).notNull(),
  role: varchar("role", { length: 20 }).notNull(),
  content: text("content").notNull(),
  engine: varchar("engine", { length: 40 }).notNull().default("flow"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/**
 * TESTIMONIOS — prueba social editable desde la base de datos.
 */
export const testimonials = pgTable("testimonials", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 140 }).notNull(),
  role: varchar("role", { length: 180 }).notNull().default(""),
  quote: text("quote").notNull(),
  rating: integer("rating").notNull().default(5),
  service: varchar("service", { length: 80 }).notNull().default("general"),
  featured: boolean("featured").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type Lead = typeof leads.$inferSelect;
export type NewLead = typeof leads.$inferInsert;
export type ChatMessage = typeof chatMessages.$inferSelect;
export type Testimonial = typeof testimonials.$inferSelect;
