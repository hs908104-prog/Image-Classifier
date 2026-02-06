import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===
export const medicines = pgTable("medicines", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  uses: text("uses").notNull(),
  dosage: text("dosage").notNull(),
  ageGroups: text("age_groups").notNull(), // e.g. "Child, Adult, Elderly"
  sideEffects: text("side_effects").notNull(),
  precautions: text("precautions").notNull(),
  alternatives: text("alternatives").notNull(), // Comma separated list of alternative medicines
  createdAt: timestamp("created_at").defaultNow(),
});

// === BASE SCHEMAS ===
export const insertMedicineSchema = createInsertSchema(medicines).omit({ id: true, createdAt: true });

// === EXPLICIT API CONTRACT TYPES ===
export type Medicine = typeof medicines.$inferSelect;
export type InsertMedicine = z.infer<typeof insertMedicineSchema>;

export type MedicineResponse = Medicine;
export type MedicineListResponse = Medicine[];

export interface SearchMedicinesParams {
  q?: string;
  ageGroup?: string;
}
