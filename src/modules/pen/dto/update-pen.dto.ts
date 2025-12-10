import { createZodDto } from 'nestjs-zod';
import { UpdatePenSchema } from '../schemas/update-pen.schema';

export class UpdatePenDto extends createZodDto(UpdatePenSchema) {}
