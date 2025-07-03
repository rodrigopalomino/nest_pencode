import { Module } from '@nestjs/common';
import { PenService } from './pen.service';
import { PenController } from './pen.controller';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [PenService],
  controllers: [PenController],
})
export class PenModule {}
