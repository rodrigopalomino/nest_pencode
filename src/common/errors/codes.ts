//* src/common/errors/codes.ts

import { HttpException, HttpStatus } from '@nestjs/common';

// ===================================================================================
export interface ApiErrorPayload {
  status: number;
  code: string;
  message: string;
  details?: Record<string, unknown>;
}

// ===================================================================================
export enum ErrorCode {
  ERR_BAD_REQUEST = 'ERR_BAD_REQUEST', // 400 - Request mal formado o parámetros inválidos.
  ERR_VALIDATION_FAILED = 'ERR_VALIDATION_FAILED', // 400/422 - No cumple reglas de validación/negocio.
  ERR_UNAUTHORIZED = 'ERR_UNAUTHORIZED', // 401 - Sin autenticación o token inválido/expirado.
  ERR_FORBIDDEN = 'ERR_FORBIDDEN', // 403 - Autenticado pero sin permisos.
  ERR_NOT_FOUND = 'ERR_NOT_FOUND', // 404 - Recurso no existe o no es accesible.
  ERR_CONFLICT = 'ERR_CONFLICT', // 409 - Conflicto de estado/condición de carrera.
  ERR_ALREADY_EXISTS = 'ERR_ALREADY_EXISTS', // 409 - Recurso duplicado (clave única).
  ERR_UNPROCESSABLE_ENTITY = 'ERR_UNPROCESSABLE_ENTITY', // 422 - Datos válidos pero semántica imposible.
  ERR_TOO_MANY_REQUESTS = 'ERR_TOO_MANY_REQUESTS', // 429 - Límite de peticiones excedido (rate limit).
  ERR_DEPENDENCY_FAILED = 'ERR_DEPENDENCY_FAILED', // 424 - Falló una dependencia externa requerida.
  ERR_TIMEOUT = 'ERR_TIMEOUT', // 504 - Operación excedió el tiempo de espera.
  ERR_SERVICE_UNAVAILABLE = 'ERR_SERVICE_UNAVAILABLE', // 503 - Servicio caído o en mantenimiento.
  ERR_NOT_IMPLEMENTED = 'ERR_NOT_IMPLEMENTED', // 501 - Funcionalidad/endpoint no implementado.
  ERR_SERVER_ERROR = 'ERR_SERVER_ERROR', // 500 - Error interno inesperado.
  ERR_INVALID_FILTER = 'ERR_INVALID_FILTER',

  ERR_INVALID_INCLUDE = 'ERR_INVALID_INCLUDE',

  // ===================================================================================
  // ===================================================================================
  AUTH_EMAIL_ALREADY_EXISTS = 'AUTH_EMAIL_ALREADY_EXISTS',
  AUTH_INVALID_CREDENTIALS = 'AUTH_INVALID_CREDENTIALS',

  // ===================================================================================
  // ===================================================================================
  PEN_NOT_FOUND = 'PEN_NOT_FOUND',
}

export class DomainException extends HttpException {
  constructor(
    code: ErrorCode,
    message: string,
    status: HttpStatus = HttpStatus.INTERNAL_SERVER_ERROR,
    details?: ApiErrorPayload['details'],
  ) {
    super({ status, code, message, details } satisfies ApiErrorPayload, status);
  }
}
