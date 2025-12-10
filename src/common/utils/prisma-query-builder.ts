// src/common/utils/prisma-query-builder.ts
import { QueryOptionsSchemaType } from '../schema/query-options.dto';
import { CoreErrors } from '../errors/factory';

export interface PrismaPaginationResult {
  take?: number;
  skip?: number;
  orderBy: Record<string, 'asc' | 'desc'>;
}

export function buildPagination(
  options?: QueryOptionsSchemaType,
): PrismaPaginationResult {
  const page = options?.page ? Number(options.page) : undefined;
  const limit = options?.limit ? Number(options.limit) : undefined;
  const sortBy = options?.sortBy ?? 'id';
  const order = options?.order ?? 'asc';

  const pagination: PrismaPaginationResult = {
    orderBy: { [sortBy]: order },
  };

  if (limit !== undefined) {
    pagination.take = limit;
    pagination.skip = page ? (page - 1) * limit : 0;
  }

  return pagination;
}

export function buildFilters<T>(filters?: Record<string, unknown>): T {
  if (!filters) return {} as T;

  const parsed: Record<string, unknown> = {};

  const numericRegex = /^-?\d+(\.\d+)?$/;

  const toNumberIfNumeric = (val: string) =>
    numericRegex.test(val) ? Number(val) : val;

  const toArray = (val: string) =>
    val.split(',').map((v) => toNumberIfNumeric(v.trim()));

  for (const [key, value] of Object.entries(filters)) {
    // Caso: filtros[campo][operador] = X
    if (typeof value === 'object' && value !== null) {
      const inner = value as Record<string, unknown>;
      const parsedInner: Record<string, unknown> = {};

      for (const [op, raw] of Object.entries(inner)) {
        const strVal = String(raw);

        if (op === 'in' || op === 'notIn') {
          parsedInner[op] = toArray(strVal);
          continue;
        }

        if (['gt', 'gte', 'lt', 'lte', 'equals'].includes(op)) {
          parsedInner[op] = numericRegex.test(strVal) ? Number(strVal) : raw;
          continue;
        }

        if (['contains', 'startsWith', 'endsWith'].includes(op)) {
          parsedInner[op] = strVal;
          continue;
        }

        parsedInner[op] = raw;
      }

      parsed[key] = parsedInner;
      continue;
    }

    // Caso simple: filtros[campo] = "1" → 1
    if (typeof value === 'string' && numericRegex.test(value)) {
      parsed[key] = Number(value);
      continue;
    }

    // Caso simple: filtros[campo] = "1,2,3"
    if (typeof value === 'string' && value.includes(',')) {
      parsed[key] = { in: toArray(value) };
      continue;
    }

    // Caso simple: texto → contains
    if (typeof value === 'string') {
      parsed[key] = { contains: value };
      continue;
    }

    parsed[key] = value;
  }

  return parsed as T;
}

export function buildInclude(
  raw?: string[] | string,
  allowed?: string[],
): Record<string, unknown> {
  if (!raw) return {};
  console.log('paso');

  const includeList = Array.isArray(raw)
    ? raw.flatMap((v) => v.split(','))
    : String(raw).split(',');

  const include: Record<string, unknown> = {};
  const invalid: string[] = [];

  includeList.forEach((item) => {
    const key = item.trim();
    if (!key) return;

    if (allowed && !allowed.includes(key)) {
      invalid.push(key);
      return;
    }

    include[key] = true;
  });
  console.log('invalid => ', invalid);

  if (invalid.length > 0) {
    console.log('entro');

    throw CoreErrors.invalidInclude('Parámetros de include inválidos.', {
      invalid,
      allowed: allowed ?? null,
    });

    // throw new BadRequestException({
    //   message: 'Parámetros de include inválidos.',
    //   invalid,
    //   allowed: allowed ?? null,
    // });
  }

  return include;
}

export function prismaQueryBuilder<
  WhereType,
  IncludeType extends Record<string, unknown>,
>(options: QueryOptionsSchemaType, allowedIncludes?: string[]) {
  return {
    ...buildPagination(options),
    where: buildFilters<WhereType>(options.filtros),
    include: buildInclude(options.include, allowedIncludes) as IncludeType,
  };
}
