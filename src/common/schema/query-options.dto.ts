import z from 'zod';

export const QueryOptionsSchema = z.object({
  page: z.coerce.number().int().min(1).optional(),
  limit: z.coerce.number().int().min(1).optional(),
  sortBy: z.string().optional().default('id'),
  order: z.enum(['asc', 'desc']).optional().default('asc'),
  filtros: z.record(z.string(), z.any()).optional().default({}),
  include: z.array(z.string()).optional().default([]),
});

export type QueryOptionsSchemaType = z.infer<typeof QueryOptionsSchema>;
