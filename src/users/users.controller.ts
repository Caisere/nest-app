import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { type UserInterface, UsersService } from './users.service.js';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  getUsers() {
    return this.usersService.getUsers();
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  getUserById(@Param('id', ParseIntPipe) id: number): UserInterface {
    return this.usersService.getUserById(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  createUser(
    @Body() userData: Omit<UserInterface, 'id' | 'createdAt' | 'updatedAt'>,
  ): UserInterface {
    // const mockUser = {
    //   name: 'Omoshola E',
    //   email: 'test@email.com',
    //   age: 100,
    // };
    return this.usersService.createUser(userData);
  }
}
