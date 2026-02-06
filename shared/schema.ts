import { pgTable, text, serial, timestamp, integer, boolean } from "drizzle-orm/pg-core";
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
  imageUrl: text("image_url"), // URL to medicine image
  createdAt: timestamp("created_at").defaultNow(),
});

export const profiles = pgTable("profiles", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  age: integer("age").notNull(),
  gender: text("gender").notNull(),
  bloodGroup: text("blood_group"),
  allergies: text("allergies"),
  medicalConditions: text("medical_conditions"),
  createdAt: timestamp("created_at").defaultNow(),
});

// === BASE SCHEMAS ===
export const insertMedicineSchema = createInsertSchema(medicines).omit({ id: true, createdAt: true });
export const insertProfileSchema = createInsertSchema(profiles).omit({ id: true, createdAt: true });

// === EXPLICIT API CONTRACT TYPES ===
export type Medicine = typeof medicines.$inferSelect;
export type InsertMedicine = z.infer<typeof insertMedicineSchema>;
export type Profile = typeof profiles.$inferSelect;
export type InsertProfile = z.infer<typeof insertProfileSchema>;

export type MedicineResponse = Medicine;
export type MedicineListResponse = Medicine[];
export type ProfileResponse = Profile;

export interface SearchMedicinesParams {
  q?: string;
  ageGroup?: string;
}
