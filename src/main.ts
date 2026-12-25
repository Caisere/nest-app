import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      disableErrorMessages: false,
      whitelist: true,
      transform: true,
    }),
  );
  const configService = app.get(ConfigService);
  app.setGlobalPrefix('api/v1', { exclude: ['health'] });
  await app.listen(configService.get<number>('PORT') ?? 3000);
}
await bootstrap();
