import { medicines, profiles, type Medicine, type InsertMedicine, type SearchMedicinesParams, type Profile, type InsertProfile } from "@shared/schema";
import { db } from "./db";
import { eq, ilike, or, and } from "drizzle-orm";

export interface IStorage {
  getAllMedicines(): Promise<Medicine[]>;
  searchMedicines(params: SearchMedicinesParams): Promise<Medicine[]>;
  getMedicine(id: number): Promise<Medicine | undefined>;
  createMedicine(medicine: InsertMedicine): Promise<Medicine>;
  updateMedicineImage(id: number, imageUrl: string): Promise<Medicine>;
  
  getProfile(): Promise<Profile | undefined>;
  updateProfile(profile: InsertProfile): Promise<Profile>;
}

export class DatabaseStorage implements IStorage {
  async getAllMedicines(): Promise<Medicine[]> {
    return await db.select().from(medicines);
  }

  async searchMedicines(params: SearchMedicinesParams): Promise<Medicine[]> {
    const conditions = [];

    if (params.q) {
      const searchTerm = `%${params.q}%`;
      conditions.push(or(
        ilike(medicines.name, searchTerm),
        ilike(medicines.uses, searchTerm),
        ilike(medicines.description, searchTerm)
      ));
    }

    if (params.ageGroup) {
      conditions.push(ilike(medicines.ageGroups, `%${params.ageGroup}%`));
    }

    if (conditions.length === 0) {
      return this.getAllMedicines();
    }

    return await db.select().from(medicines).where(and(...conditions));
  }

  async getMedicine(id: number): Promise<Medicine | undefined> {
    const [medicine] = await db.select().from(medicines).where(eq(medicines.id, id));
    return medicine;
  }

  async createMedicine(insertMedicine: InsertMedicine): Promise<Medicine> {
    const [medicine] = await db.insert(medicines).values(insertMedicine).returning();
    return medicine;
  }

  async updateMedicineImage(id: number, imageUrl: string): Promise<Medicine> {
    const [updated] = await db.update(medicines)
      .set({ imageUrl })
      .where(eq(medicines.id, id))
      .returning();
    return updated;
  }

  async getProfile(): Promise<Profile | undefined> {
    const [profile] = await db.select().from(profiles).limit(1);
    return profile;
  }

  async updateProfile(insertProfile: InsertProfile): Promise<Profile> {
    const existing = await this.getProfile();
    if (existing) {
      const [updated] = await db.update(profiles)
        .set(insertProfile)
        .where(eq(profiles.id, existing.id))
        .returning();
      return updated;
    }
    const [created] = await db.insert(profiles).values(insertProfile).returning();
    return created;
  }
}

export const storage = new DatabaseStorage();
