import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

async function seedDatabase() {
  const existing = await storage.getAllMedicines();
  if (existing.length > 0) return;

  const sampleMedicines = [
    {
      name: "Paracetamol",
      description: "A common painkiller used to treat aches and pain.",
      uses: "Fever, Headache, Muscle pain, Arthritis, Backache, Toothache, Cold",
      dosage: "Adults: 500mg-1g every 4-6 hours. Children: Dosage based on weight.",
      ageGroups: "Child, Adult, Elderly",
      sideEffects: "Nausea, Rash, Liver damage (if overdosed)",
      precautions: "Avoid alcohol. Do not exceed recommended dose.",
      alternatives: "Ibuprofen, Aspirin"
    },
    {
      name: "Ibuprofen",
      description: "Non-steroidal anti-inflammatory drug (NSAID).",
      uses: "Pain relief, Fever, Inflammation, Arthritis, Menstrual cramps",
      dosage: "Adults: 200-400mg every 4-6 hours. Take with food.",
      ageGroups: "Child, Adult, Elderly",
      sideEffects: "Stomach upset, Heartburn, Ulcers, Dizziness",
      precautions: "Take with food/milk. Caution in asthma/kidney issues.",
      alternatives: "Naproxen, Paracetamol"
    },
    {
      name: "Amoxicillin",
      description: "Penicillin antibiotic used to treat bacterial infections.",
      uses: "Ear infections, Pneumonia, Bronchitis, Skin infections, UTI",
      dosage: "Prescribed dosage usually 250-500mg every 8 hours.",
      ageGroups: "Child, Adult, Elderly",
      sideEffects: "Nausea, Vomiting, Diarrhea, Rash",
      precautions: "Finish full course. Report allergic reactions immediately.",
      alternatives: "Azithromycin, Cephalexin"
    },
    {
      name: "Cetirizine",
      description: "Antihistamine used to relieve allergy symptoms.",
      uses: "Hay fever, Allergy symptoms, Hives, Itching, Runny nose",
      dosage: "Adults: 10mg once daily. Children: 2.5-5mg depending on age.",
      ageGroups: "Child, Adult, Elderly",
      sideEffects: "Drowsiness, Dry mouth, Fatigue",
      precautions: "May cause drowsiness. Caution when driving.",
      alternatives: "Loratadine, Fexofenadine"
    },
    {
      name: "Metformin",
      description: "First-line medication for type 2 diabetes.",
      uses: "Type 2 Diabetes, PCOS",
      dosage: "Usually started at 500mg once or twice daily with meals.",
      ageGroups: "Adult, Elderly",
      sideEffects: "Nausea, Stomach upset, Metallic taste",
      precautions: "Take with meals to reduce stomach upset. Monitor kidney function.",
      alternatives: "Gliclazide, Sitagliptin"
    },
    {
      name: "Omeprazole",
      description: "Proton pump inhibitor (PPI) that decreases stomach acid.",
      uses: "GERD, Acid reflux, Ulcers, Heartburn",
      dosage: "20mg once daily before a meal.",
      ageGroups: "Adult, Elderly",
      sideEffects: "Headache, Stomach pain, Gas",
      precautions: "Long-term use may affect bone density.",
      alternatives: "Lansoprazole, Esomeprazole"
    },
    {
      name: "Aspirin",
      description: "Pain reliever and blood thinner.",
      uses: "Pain, Fever, Heart attack prevention, Stroke prevention",
      dosage: "Pain: 300-600mg every 4 hours. Heart health: 75mg daily.",
      ageGroups: "Adult, Elderly",
      sideEffects: "Stomach bleeding, Ulcers, Nausea",
      precautions: "Avoid in children under 16 (Reye's syndrome risk).",
      alternatives: "Clopidogrel (for blood thinning), Paracetamol (for pain)"
    },
    {
      name: "Loratadine",
      description: "Non-drowsy antihistamine.",
      uses: "Allergies, Hay fever, Hives",
      dosage: "10mg once daily.",
      ageGroups: "Child, Adult, Elderly",
      sideEffects: "Headache, Tiredness (rare)",
      precautions: "Safe for most people. Consult if pregnant.",
      alternatives: "Cetirizine, Fexofenadine"
    },
    {
      name: "Atorvastatin",
      description: "Statin medication used to lower cholesterol.",
      uses: "High cholesterol, Heart disease prevention",
      dosage: "10-80mg once daily, usually at night.",
      ageGroups: "Adult, Elderly",
      sideEffects: "Muscle pain, Digestive issues, Headache",
      precautions: "Avoid grapefruit juice. Monitor liver function.",
      alternatives: "Rosuvastatin, Simvastatin"
    },
    {
      name: "Salbutamol (Inhaler)",
      description: "Bronchodilator that relaxes muscles in the airways.",
      uses: "Asthma, COPD, Wheezing",
      dosage: "1-2 puffs every 4-6 hours as needed.",
      ageGroups: "Child, Adult, Elderly",
      sideEffects: "Tremors, Nervousness, Palpitations",
      precautions: "Use spacer for better effectiveness.",
      alternatives: "Levalbuterol"
    }
  ];

  for (const med of sampleMedicines) {
    await storage.createMedicine(med);
  }
  console.log("Database seeded with sample medicines");
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.medicines.list.path, async (req, res) => {
    try {
      const q = req.query.q as string | undefined;
      const ageGroup = req.query.ageGroup as string | undefined;
      const results = await storage.searchMedicines({ q, ageGroup });
      res.json(results);
    } catch (err) {
      res.status(500).json({ message: "Failed to fetch medicines" });
    }
  });

  app.get(api.medicines.get.path, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
         return res.status(400).json({ message: "Invalid ID" });
      }
      const medicine = await storage.getMedicine(id);
      if (!medicine) {
        return res.status(404).json({ message: "Medicine not found" });
      }
      res.json(medicine);
    } catch (err) {
      res.status(500).json({ message: "Failed to fetch medicine" });
    }
  });

  app.post(api.medicines.uploadImage.path, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const { imageUrl } = req.body;
      if (!imageUrl) {
        return res.status(400).json({ message: "Image data is required" });
      }
      const updated = await storage.updateMedicineImage(id, imageUrl);
      res.json({ imageUrl: updated.imageUrl });
    } catch (err) {
      res.status(500).json({ message: "Failed to upload image" });
    }
  });

  app.get(api.profile.get.path, async (req, res) => {
    try {
      const profile = await storage.getProfile();
      if (!profile) {
        return res.status(404).json({ message: "Profile not found" });
      }
      res.json(profile);
    } catch (err) {
      res.status(500).json({ message: "Failed to fetch profile" });
    }
  });

  app.post(api.profile.update.path, async (req, res) => {
    try {
      const input = api.profile.update.input.parse(req.body);
      const profile = await storage.updateProfile(input);
      res.json(profile);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      res.status(500).json({ message: "Failed to update profile" });
    }
  });

  // Initial seeding
  seedDatabase().catch(console.error);

  return httpServer;
}
