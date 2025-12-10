//* src/modules/pen/pen.controller.ts

import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { PenService } from './pen.service';
import { UpdatePenDto } from './dto/update-pen.dto';
import { QueryOptionsSchemaType } from 'src/common/schema/query-options.dto';

@Controller('pen')
export class PenController {
  constructor(private readonly penService: PenService) {}

  // ===================================================================================
  @Post()
  createPen() {
    return this.penService.createPen();
  }

  // ===================================================================================
  @Put(':id')
  updatePen(@Param('id', ParseIntPipe) id: number, @Body() body: UpdatePenDto) {
    return this.penService.updatePen(id, body);
  }

  // ===================================================================================
  // @UseGuards(JwtAuthGuard)
  @Get()
  getPens(@Query() options: QueryOptionsSchemaType) {
    return this.penService.getPens(options);
  }

  // ===================================================================================
  @Get(':pen_id')
  getPen(
    @Param('pen_id', ParseIntPipe) pen_id: number,
    @Query() options: QueryOptionsSchemaType,
  ) {
    return this.penService.getPen(pen_id, options);
  }
}
