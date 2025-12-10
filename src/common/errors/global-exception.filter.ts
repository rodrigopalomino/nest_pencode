import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { ZodError } from 'zod';
import { CoreErrors } from './factory';
import { formatZodErrors } from './zod-formatter';
import type { Response } from 'express';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    // 1️⃣ Error proveniente del ZodValidationPipe
    if (
      exception instanceof HttpException &&
      'error' in exception &&
      (exception as HttpException & { error?: unknown }).error instanceof
        ZodError
    ) {
      const zodErr = (exception as HttpException & { error: ZodError }).error;
      const details = formatZodErrors(zodErr);
      const err = CoreErrors.validationFailed('Validación fallida.', details);
      response.status(err.getStatus()).json(err.getResponse());
      return;
    }

    // 2️⃣ ZodError directo
    if (exception instanceof ZodError) {
      const details = formatZodErrors(exception);
      const err = CoreErrors.validationFailed('Validación fallida.', details);
      response.status(err.getStatus()).json(err.getResponse());
      return;
    }

    // 3️⃣ HttpExceptions normales (incluye DomainException)
    if (exception instanceof HttpException) {
      response.status(exception.getStatus()).json(exception.getResponse());
      return;
    }

    // 4️⃣ Fallback general
    const err = CoreErrors.serverError('Error interno del servidor.');
    response.status(HttpStatus.INTERNAL_SERVER_ERROR).json(err.getResponse());
  }
}
