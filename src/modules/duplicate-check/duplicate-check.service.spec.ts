import { Test, TestingModule } from '@nestjs/testing';
import { DuplicateCheckService } from './duplicate-check.service';

describe('DuplicateCheckService', () => {
  let service: DuplicateCheckService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DuplicateCheckService],
    }).compile();

    service = module.get<DuplicateCheckService>(DuplicateCheckService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
