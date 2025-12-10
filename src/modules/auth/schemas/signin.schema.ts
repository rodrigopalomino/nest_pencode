import { z } from 'zod';

export const SigninSchema = z.object({
  email: z.string().email('Email is invalid'),

  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(100, 'Password must be less than 100 characters'),
});

export type SigninSchemaType = z.infer<typeof SigninSchema>;
