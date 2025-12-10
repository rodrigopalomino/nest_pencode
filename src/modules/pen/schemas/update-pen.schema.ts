import { z } from 'zod';

export const UpdatePenSchema = z.object({
  title: z.string().optional(),
  code_html: z.string().optional(),
  code_css: z.string().optional(),
  code_js: z.string().optional(),
});

export type UpdatePenSchemaType = z.infer<typeof UpdatePenSchema>;
