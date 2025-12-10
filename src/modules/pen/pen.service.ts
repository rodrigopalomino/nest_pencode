//* src/modules/pen/pen.service.ts

import { Injectable } from '@nestjs/common';
import { PenRepository } from './pen.repository';
import { CoreResponse } from 'src/common/utils/core.response';
import { UpdatePenSchemaType } from './schemas/update-pen.schema';
import { CoreErrors } from 'src/common/errors/factory';
import { QueryOptionsSchemaType } from 'src/common/schema/query-options.dto';
import {
  buildInclude,
  prismaQueryBuilder,
} from 'src/common/utils/prisma-query-builder';
import { Prisma } from '@prisma/client';
import { DomainException } from 'src/common/errors/codes';
import { handlePrismaFilterError } from 'src/common/utils/prisma-filter.util';

@Injectable()
export class PenService {
  // ===================================================================================
  constructor(private readonly repo: PenRepository) {}

  // ===================================================================================
  async createPen() {
    const newPen = await this.repo.create({
      title: 'New Pen',
      code_css: '',
      code_html: '',
      code_js: '',
      user: {
        connect: { id: 'bf63aeaa-880e-471e-b7aa-838e4dc4bbab' },
      },
    });

    return CoreResponse.created('Pen creado correctamente', newPen);
  }

  // ===================================================================================
  async updatePen(pen_id: number, data: UpdatePenSchemaType) {
    const existing = await this.repo.findUnique(pen_id);

    if (!existing) {
      throw CoreErrors.penNotFound();
    }

    const updated = await this.repo.update(pen_id, data);

    return CoreResponse.updated('Pen actualizado correctamente', updated);
  }

  // ===================================================================================
  async getPens(options: QueryOptionsSchemaType) {
    try {
      const query = prismaQueryBuilder<Prisma.penWhereInput, Prisma.penInclude>(
        options,
        ['user', 'collection', 'comment', 'pennTag', 'reactionPen', 'viewPen'],
      );

      const page = options.page ? Number(options.page) : 1;
      const limit = options.limit ? Number(options.limit) : undefined;

      return await this.repo.findMany(query, page, limit);
    } catch (err) {
      if (err instanceof DomainException) throw err;
      return handlePrismaFilterError(err);
    }
  }

  // ===================================================================================
  async getPen(pen_id: number, options: QueryOptionsSchemaType) {
    const query = {
      include: buildInclude(options.include, [
        'user',
        'collection',
        'comment',
        'pennTag',
        'reactionPen',
        'viewPen',
      ]),
    };

    const pen = await this.repo.findUnique(pen_id, query);

    if (!pen) {
      throw CoreErrors.penNotFound();
    }

    return {
      data: pen,
    };
  }
}
