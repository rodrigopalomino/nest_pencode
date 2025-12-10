import { Module } from '@nestjs/common';
import { PenService } from './pen.service';
import { PenController } from './pen.controller';
import { PenRepository } from './pen.repository';

@Module({
  imports: [],
  providers: [PenService, PenRepository],
  controllers: [PenController],
})
export class PenModule {}
