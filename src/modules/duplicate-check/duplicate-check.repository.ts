import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class DuplicateCheckRepository {
  // ===================================================================================
  constructor(private readonly prismaService: PrismaService) {}

  // ===================================================================================
  async checkDuplicate(
    model: 'user' | 'curso' | 'horario',
    attribute: string,
    value: string,
  ) {
    switch (model) {
      case 'user':
        return this.prismaService.user.findFirst({
          where: { [attribute]: value },
        });

      default:
        throw new Error(`Modelo no soportado: ${model}`);
    }
  }
}
