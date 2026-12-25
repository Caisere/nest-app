import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  testHome(): string {
    return 'Hello from the Application Home Endpoint!';
  }
}
