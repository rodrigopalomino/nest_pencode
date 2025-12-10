import { CoreErrors } from '../errors/factory';

export function handlePrismaFilterError(err: unknown): never {
  const isObj = typeof err === 'object' && err !== null;
  const errorObj = isObj ? (err as { message?: string }) : null;
  const message = errorObj?.message ?? '';

  // Detectamos errores comunes de Prisma sobre filtros inválidos
  const isPrismaFilterError =
    typeof message === 'string' &&
    (message.includes('Unknown argument') || message.includes('Argument'));

  if (isPrismaFilterError) {
    const match = message.match(/where:\s*{\s*(\w+)/);
    const campo = match?.[1] ?? null;

    throw CoreErrors.invalidFilter(
      'El filtro aplicado no es válido para este campo.',
      {
        campo,
        detalle:
          'Verifica que el tipo del filtro coincida con el tipo del campo.',
      },
    );
  }

  // Si no es error de filtro → se lanza un BAD_REQUEST genérico
  throw CoreErrors.badRequest('Error inesperado al procesar los filtros.');
}
