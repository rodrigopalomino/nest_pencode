import { Test, TestingModule } from '@nestjs/testing';
import { PenController } from './pen.controller';

describe('PenController', () => {
  let controller: PenController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PenController],
    }).compile();

    controller = module.get<PenController>(PenController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
