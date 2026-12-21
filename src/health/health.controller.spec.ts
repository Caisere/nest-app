import { Test, TestingModule } from '@nestjs/testing';
import { HealthController } from './health.controller.js';


describe('HealthController', () => {
  let controller: HealthController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [HealthController],
    }).compile();

    controller = module.get<HealthController>(HealthController);
  });

  it('should be defined', async () => {
    const result = controller.health();

    expect(controller).toBeDefined();
    expect(result).toEqual({
      status: true,
      message: 'API-Endpoint is working perfectly',
      timestamp: expect.any(Date),
    });
  });
});
