import { Injectable } from '@nestjs/common';
import { DuplicateCheckRepository } from './duplicate-check.repository';
import { DuplicateCheckDto } from './dto/duplicate-check.dto';

@Injectable()
export class DuplicateCheckService {
  // ===================================================================================
  constructor(private readonly repo: DuplicateCheckRepository) {}

  // ===================================================================================
  async duplicateCheck(dto: DuplicateCheckDto) {
    const result = await this.repo.checkDuplicate(
      dto.context,
      dto.attribute,
      dto.value,
    );

    return {
      success: true,
      payload: {
        errors: {
          [dto.attribute]: result
            ? ['That Email is already taken. Please choose another!']
            : [],
        },
      },
    };
  }
}
