import { z } from 'zod';

export const wishlistSchema = z.object({
  title: z.string().trim().min(1, 'Enter name').max(100, 'Less than 100 characters'),
});
