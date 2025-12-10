//* src/modules/pen/pen.repository.ts

import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { buildPaginatedResponse } from 'src/common/utils/paginate-response';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class PenRepository {
  // ===================================================================================
  constructor(private readonly prismaService: PrismaService) {}

  // ===================================================================================
  async findMany(args: Prisma.penFindManyArgs, page = 1, limit?: number) {
    const total = await this.prismaService.pen.count({
      where: args.where,
    });
    const data = await this.prismaService.pen.findMany(args);
    return buildPaginatedResponse(data, total, page, limit);
  }

  // ===================================================================================
  findUnique(pen_id: number, args?: Omit<Prisma.penFindUniqueArgs, 'where'>) {
    return this.prismaService.pen.findUnique({
      where: { id: pen_id },
      ...args,
    });
  }

  // ===================================================================================
  create(data: Prisma.penCreateInput) {
    return this.prismaService.pen.create({ data });
  }

  // ===================================================================================
  update(pen_id: number, data: Prisma.penUpdateInput) {
    return this.prismaService.pen.update({
      where: {
        id: pen_id,
      },
      data,
    });
  }
}
