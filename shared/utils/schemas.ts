import { z } from 'zod';

export const wishlistSchema = z.object({
  title: z.string().trim().min(1, 'Enter name').max(100, 'Less than 100 characters'),
});

export const giftSchema = z.object({
  title: z.string().trim().min(1, 'Enter name').max(200, 'Less than 200 characters'),
  url: z.url({ protocol: /^https?$/, error: 'Enter a valid link' })
    .max(2000, 'Link is too long')
    .or(z.literal(''))
    .transform(value => value || null),
  price: z.number('Enter value')
    .int('Only integer value')
    .positive('Price must be greater than 0')
    .max(10_000_000, 'Price is too big')
    .nullish()
    .transform(value => value || null),
  note: z.string()
    .trim()
    .max(500, 'Less than 500 characters')
    .transform(value => value || null),
});

export type GiftFormState = z.input<typeof giftSchema>;
export type Gift = z.output<typeof giftSchema>;
