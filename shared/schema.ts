import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  level: integer("level").notNull().default(1),
  xp: integer("xp").notNull().default(0),
  strength: integer("strength").notNull().default(10),
  agility: integer("agility").notNull().default(10),
  endurance: integer("endurance").notNull().default(10),
  intelligence: integer("intelligence").notNull().default(10),
  stamina: integer("stamina").notNull().default(10),
  auraColor: text("aura_color").notNull().default('purple'),
  cloak: text("cloak").notNull().default('none'),
  weapon: text("weapon").notNull().default('none'),
  title: text("title").notNull().default('Apprentice'),
  completedMissions: integer("completed_missions").notNull().default(0),
});

export const missions = pgTable("missions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  title: text("title").notNull(),
  description: text("description").notNull(),
  xpReward: integer("xp_reward").notNull(),
  type: text("type").notNull(), // 'daily', 'weekly', 'bonus'
  completed: boolean("completed").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const nutritionLogs = pgTable("nutrition_logs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  mealType: text("meal_type").notNull(), // 'breakfast', 'lunch', 'dinner', 'snack'
  description: text("description").notNull(),
  calories: integer("calories").notNull(),
  waterIntake: integer("water_intake").notNull().default(0), // in ml
  loggedAt: timestamp("logged_at").notNull().defaultNow(),
});

export const loreContent = pgTable("lore_content", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  chapter: integer("chapter").notNull(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  imageUrl: text("image_url"),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  level: true,
  xp: true,
  strength: true,
  agility: true,
  endurance: true,
  intelligence: true,
  stamina: true,
  auraColor: true,
  cloak: true,
  weapon: true,
  title: true,
  completedMissions: true,
});

export const loginSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(1),
});

export const insertMissionSchema = createInsertSchema(missions).omit({
  id: true,
  completed: true,
  createdAt: true,
});

export const insertNutritionLogSchema = createInsertSchema(nutritionLogs).omit({
  id: true,
  loggedAt: true,
});

export const updateCharacterSchema = z.object({
  auraColor: z.string().optional(),
  cloak: z.string().optional(),
  weapon: z.string().optional(),
});

export const completeMissionSchema = z.object({
  missionId: z.string(),
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type LoginUser = z.infer<typeof loginSchema>;
export type User = typeof users.$inferSelect;
export type Mission = typeof missions.$inferSelect;
export type InsertMission = z.infer<typeof insertMissionSchema>;
export type NutritionLog = typeof nutritionLogs.$inferSelect;
export type InsertNutritionLog = z.infer<typeof insertNutritionLogSchema>;
export type LoreContent = typeof loreContent.$inferSelect;
export type UpdateCharacter = z.infer<typeof updateCharacterSchema>;
export type CompleteMission = z.infer<typeof completeMissionSchema>;
