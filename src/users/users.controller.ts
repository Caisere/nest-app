import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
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

  @Patch(':id')
  @HttpCode(HttpStatus.ACCEPTED)
  updateUser(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserData: Partial<Omit<UserInterface, 'id' | 'createdAt'>>,
  ): UserInterface {
    return this.usersService.updateUser(id, updateUserData);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  deleteUser(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.deleteUser(id);
  }
}
