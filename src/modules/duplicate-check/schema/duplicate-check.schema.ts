import { z } from 'zod';

export const DuplicateCheckSchema = z.object({
  context: z.enum(['user']),
  attribute: z.string().nonempty(),
  value: z.string().nonempty(),
});

export type DuplicateCheckSchemaType = z.infer<typeof DuplicateCheckSchema>;
