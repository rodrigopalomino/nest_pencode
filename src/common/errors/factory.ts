//* src/common/errors/factory.ts

import { HttpStatus } from '@nestjs/common';
import { DomainException, ErrorCode } from 'src/common/errors/codes';

type Details = Record<string, unknown> | undefined;

export const CoreErrors = {
  // ===================================================================================
  badRequest: (message = 'Solicitud inválida.', details?: Details) =>
    new DomainException(
      ErrorCode.ERR_BAD_REQUEST,
      message,
      HttpStatus.BAD_REQUEST,
      details,
    ),

  // ===================================================================================
  validationFailed: (
    message = 'Validación fallida.',
    details?: Details,
    status: HttpStatus = HttpStatus.UNPROCESSABLE_ENTITY,
  ) =>
    new DomainException(
      ErrorCode.ERR_VALIDATION_FAILED,
      message,
      status,
      details,
    ),

  // ===================================================================================
  unauthorized: (message = 'No autenticado.', details?: Details) =>
    new DomainException(
      ErrorCode.ERR_UNAUTHORIZED,
      message,
      HttpStatus.UNAUTHORIZED,
      details,
    ),

  // ===================================================================================
  forbidden: (message = 'Acceso denegado.', details?: Details) =>
    new DomainException(
      ErrorCode.ERR_FORBIDDEN,
      message,
      HttpStatus.FORBIDDEN,
      details,
    ),

  // ===================================================================================
  notFound: (message = 'Recurso no encontrado.', details?: Details) =>
    new DomainException(
      ErrorCode.ERR_NOT_FOUND,
      message,
      HttpStatus.NOT_FOUND,
      details,
    ),

  // ===================================================================================
  conflict: (message = 'Conflicto de estado.', details?: Details) =>
    new DomainException(
      ErrorCode.ERR_CONFLICT,
      message,
      HttpStatus.CONFLICT,
      details,
    ),

  // ===================================================================================
  alreadyExists: (message = 'Recurso ya existe.', details?: Details) =>
    new DomainException(
      ErrorCode.ERR_ALREADY_EXISTS,
      message,
      HttpStatus.CONFLICT,
      details,
    ),

  // ===================================================================================
  unprocessable: (message = 'Entidad no procesable.', details?: Details) =>
    new DomainException(
      ErrorCode.ERR_UNPROCESSABLE_ENTITY,
      message,
      HttpStatus.UNPROCESSABLE_ENTITY,
      details,
    ),

  // ===================================================================================
  tooManyRequests: (message = 'Demasiadas solicitudes.', details?: Details) =>
    new DomainException(
      ErrorCode.ERR_TOO_MANY_REQUESTS,
      message,
      HttpStatus.TOO_MANY_REQUESTS,
      details,
    ),

  // ===================================================================================
  dependencyFailed: (
    message = 'Fallo de dependencia externa.',
    details?: Details,
  ) =>
    new DomainException(
      ErrorCode.ERR_DEPENDENCY_FAILED,
      message,
      HttpStatus.FAILED_DEPENDENCY,
      details,
    ),

  // ===================================================================================
  timeout: (message = 'Tiempo de espera agotado.', details?: Details) =>
    new DomainException(
      ErrorCode.ERR_TIMEOUT,
      message,
      HttpStatus.GATEWAY_TIMEOUT,
      details,
    ),

  // ===================================================================================
  serviceUnavailable: (
    message = 'Servicio no disponible.',
    details?: Details,
  ) =>
    new DomainException(
      ErrorCode.ERR_SERVICE_UNAVAILABLE,
      message,
      HttpStatus.SERVICE_UNAVAILABLE,
      details,
    ),

  // ===================================================================================
  notImplemented: (message = 'No implementado.', details?: Details) =>
    new DomainException(
      ErrorCode.ERR_NOT_IMPLEMENTED,
      message,
      HttpStatus.NOT_IMPLEMENTED,
      details,
    ),

  // ===================================================================================
  serverError: (message = 'Error interno del servidor.', details?: Details) =>
    new DomainException(
      ErrorCode.ERR_SERVER_ERROR,
      message,
      HttpStatus.INTERNAL_SERVER_ERROR,
      details,
    ),
  // ===================================================================================
  invalidFilter: (
    message = 'El filtro enviado no es válido.',
    details?: Details,
  ) =>
    new DomainException(
      ErrorCode.ERR_INVALID_FILTER,
      message,
      HttpStatus.BAD_REQUEST,
      details,
    ),

  // ===================================================================================
  invalidInclude: (
    message = 'Los parámetros de include no son válidos.',
    details?: Details,
  ) =>
    new DomainException(
      ErrorCode.ERR_INVALID_INCLUDE,
      message,
      HttpStatus.BAD_REQUEST,
      details,
    ),

  // ===================================================================================
  // ===================================================================================
  emailAlreadyExists: (details?: Details) =>
    new DomainException(
      ErrorCode.AUTH_EMAIL_ALREADY_EXISTS,
      'Este email ya está registrado.',
      HttpStatus.CONFLICT,
      details,
    ),

  invalidCredentials: (details?: Details) =>
    new DomainException(
      ErrorCode.AUTH_INVALID_CREDENTIALS,
      'Email o contraseña incorrectos.',
      HttpStatus.UNAUTHORIZED,
      details,
    ),

  // ===================================================================================
  // ===================================================================================
  penNotFound: (message = 'Pen no encontrado.', details?: Details) =>
    new DomainException(
      ErrorCode.PEN_NOT_FOUND,
      message,
      HttpStatus.NOT_FOUND,
      details,
    ),
};
