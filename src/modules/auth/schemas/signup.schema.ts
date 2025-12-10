import { z } from 'zod';

export const SignupSchema = z.object({
  fullname: z.string().min(2, 'Fullname must have at least 2 characters'),

  username: z.string().min(3, 'Username must have at least 3 characters'),

  email: z.string().email('Email is invalid'),

  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(100, 'Password must be less than 100 characters'),
});

export type SignupSchemaType = z.infer<typeof SignupSchema>;
