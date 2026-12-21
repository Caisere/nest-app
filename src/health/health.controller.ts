import { Controller, Get, HttpStatus } from '@nestjs/common';

@Controller('health')
export class HealthController {
  @Get()
  health() {
    return {
      status: true,
      message: 'API-Endpoint is working perfectly',
      timestamp: new Date(),
    };
  }
}
