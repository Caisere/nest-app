import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ConsoleLogger, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Logger } from 'nestjs-pino';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    // logger: false,
    logger: new ConsoleLogger({
      prefix: 'MyApp',
      // json: true,
      // context:
      redact: ['password', 'authorization'],
    }),
  });
  app.useGlobalPipes(
    new ValidationPipe({
      disableErrorMessages: false,
      whitelist: true,
      transform: true,
    }),
  );
  app.useLogger(app.get(Logger));
  const configService = app.get(ConfigService);
  app.setGlobalPrefix('api/v1', { exclude: ['health'] });
  await app.listen(configService.get<number>('PORT') ?? 3000);
}
await bootstrap();
