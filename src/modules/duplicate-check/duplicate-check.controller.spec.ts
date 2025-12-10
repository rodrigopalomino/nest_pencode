import { Test, TestingModule } from '@nestjs/testing';
import { DuplicateCheckController } from './duplicate-check.controller';

describe('DuplicateCheckController', () => {
  let controller: DuplicateCheckController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DuplicateCheckController],
    }).compile();

    controller = module.get<DuplicateCheckController>(DuplicateCheckController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
