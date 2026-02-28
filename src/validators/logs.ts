import { z } from 'zod';

export const CreateLogSchema = z.object({
  note: z.string().max(100, 'Note must be 100 characters or less').optional(),
});

export type CreateLogBody = z.infer<typeof CreateLogSchema>;
