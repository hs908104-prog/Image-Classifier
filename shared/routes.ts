import { z } from 'zod';
import { medicines, insertMedicineSchema } from './schema';

// ============================================
// SHARED ERROR SCHEMAS
// ============================================
export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

// ============================================
// API CONTRACT
// ============================================
export const api = {
  medicines: {
    list: {
      method: 'GET' as const,
      path: '/api/medicines',
      input: z.object({
        q: z.string().optional(),
        ageGroup: z.string().optional()
      }).optional(),
      responses: {
        200: z.array(z.custom<typeof medicines.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/medicines/:id',
      responses: {
        200: z.custom<typeof medicines.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
  },
};

// ============================================
// HELPER FUNCTIONS
// ============================================
export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

// ============================================
// TYPE HELPERS
// ============================================
export type MedicineResponse = z.infer<typeof api.medicines.get.responses[200]>;
export type MedicineListResponse = z.infer<typeof api.medicines.list.responses[200]>;
