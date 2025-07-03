import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { PenService } from './pen.service';
import { UpdatePenDto } from './dto/updatePenDto';
import { JwtAuthGuard } from '../auth/guard/jwt-auth.guard';

@Controller('pen')
export class PenController {
  constructor(private readonly penService: PenService) {}

  @Post()
  createPen() {
    return this.penService.createPen();
  }

  @Put(':id')
  updatePen(@Param('id') id: number, @Body() updatePenDto: UpdatePenDto) {
    return this.penService.updatePen(id, updatePenDto);
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  getPen() {
    return this.penService.getPens();
  }
}
