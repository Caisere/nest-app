import { Module } from '@nestjs/common';
import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../entities/user.entity.js';

@Module({
  exports: [TypeOrmModule.forFeature([User]), UsersService],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}
