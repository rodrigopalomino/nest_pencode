import { createZodDto } from 'nestjs-zod';
import { SignupSchema } from '../schemas/signup.schema';

export class SignupDto extends createZodDto(SignupSchema) {}
