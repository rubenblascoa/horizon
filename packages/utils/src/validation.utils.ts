import { z } from 'zod';

export const emailSchema = z.string().email('Invalid email address');

export const passwordSchema = z.string()
  .min(8, 'Password must be at least 8 characters')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[0-9]/, 'Password must contain at least one number')
  .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character');

export const paginationSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
  sortBy: z.string().optional(),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
});

export const dateRangeSchema = z.object({
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
}).refine(data => data.startDate <= data.endDate, {
  message: "End date must be after start date",
  path: ["endDate"]
});

export const metricTypeSchema = z.enum([
  'SLEEP_QUALITY', 
  'HRV', 
  'STRESS_LEVEL', 
  'WORKLOAD', 
  'ENERGY_LEVEL', 
  'RECOVERY_SCORE'
]);

export const riskLevelSchema = z.enum([
  'VERY_LOW', 
  'LOW', 
  'MODERATE', 
  'HIGH', 
  'VERY_HIGH'
]);
