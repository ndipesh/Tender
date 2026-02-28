import { z } from 'zod';

export const CreateHabitSchema = z.object({
  name: z.string().min(1, 'Name is required').max(30, 'Name must be 30 characters or less'),
  category: z.enum(['fitness', 'nutrition', 'study', 'hygiene', 'other']),
  targetFrequency: z.number().int().min(1, 'Target frequency must be at least 1'),
  statBoost: z.enum(['happiness', 'energy', 'hunger']),
});

export type CreateHabitBody = z.infer<typeof CreateHabitSchema>;
