//* src/modules/duplicate-check/duplicate-check.controller.ts

import { Body, Controller, Post } from '@nestjs/common';
import { DuplicateCheckDto } from './dto/duplicate-check.dto';
import { DuplicateCheckService } from './duplicate-check.service';

@Controller('duplicate-check')
export class DuplicateCheckController {
  // ===================================================================================
  constructor(private readonly duplicateCheckService: DuplicateCheckService) {}

  // ===================================================================================
  @Post()
  duplicateCheck(@Body() dto: DuplicateCheckDto) {
    return this.duplicateCheckService.duplicateCheck(dto);
  }
}
