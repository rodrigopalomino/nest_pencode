import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { UpdatePenDto } from './dto/updatePenDto';

@Injectable()
export class PenService {
  constructor(private readonly prismaService: PrismaService) {}

  async createPen() {
    const newPen = await this.prismaService.pen.create({
      data: {
        title: 'New Pen',
        code_css: '',
        code_html: '',
        code_js: '',
        user_id: '2683f1f6-ab78-4cc7-ada6-6714aaf5b523',
      },
    });

    return { message: 'Pen creado', pen: newPen };
  }

  async updatePen(id: number, updatePenDto: UpdatePenDto) {
    if (id && !(await this.prismaService.pen.findUnique({ where: { id } }))) {
      throw new NotFoundException('No se encontro pen');
    }

    const updatePen = await this.prismaService.pen.update({
      where: { id },
      data: updatePenDto,
    });

    return { message: 'Pen actualizado', pen: updatePen };
  }

  async getPens() {
    return await this.prismaService.pen.findMany();
  }

  async getPen(id: number) {
    if (id && !(await this.prismaService.pen.findUnique({ where: { id } }))) {
      throw new NotFoundException('No se encontro pen');
    }

    return await this.prismaService.pen.findUnique({ where: { id } });
  }
}
