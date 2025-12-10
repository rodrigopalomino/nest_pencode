//* src/modules/auth/auth.repository.ts

import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class AuthRepository {
  // ===================================================================================
  constructor(private readonly prismaService: PrismaService) {}

  // ===================================================================================
  findUnique(email: string) {
    return this.prismaService.user.findUnique({
      where: {
        email,
      },
    });
  }

  // ===================================================================================
  create(data: Prisma.userCreateInput) {
    return this.prismaService.user.create({ data });
  }
}
