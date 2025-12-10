import { createZodDto } from 'nestjs-zod';
import { DuplicateCheckSchema } from '../schema/duplicate-check.schema';

export class DuplicateCheckDto extends createZodDto(DuplicateCheckSchema) {}
