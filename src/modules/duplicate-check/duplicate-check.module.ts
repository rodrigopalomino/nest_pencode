import { Module } from '@nestjs/common';
import { DuplicateCheckController } from './duplicate-check.controller';
import { DuplicateCheckService } from './duplicate-check.service';
import { DuplicateCheckRepository } from './duplicate-check.repository';

@Module({
  controllers: [DuplicateCheckController],
  providers: [DuplicateCheckService, DuplicateCheckRepository],
})
export class DuplicateCheckModule {}
