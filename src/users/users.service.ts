import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto, UpdateUserDto } from './dto/create-user.dto.js';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity.js';

export interface UserInterface {
  id: number;
  name: string;
  email: string;
  age: number;
  createdAt: Date;
  updatedAt?: Date;
}

@Injectable()
export class UsersService {
  constructor(
    private readonly configService: ConfigService,

    @InjectRepository(User)
    private readonly userService: Repository<User>,
  ) {}
  private users: UserInterface[] = [
    {
      id: 1,
      name: 'John Doe',
      email: 'johndoe@gmail.com',
      age: 24,
      createdAt: new Date(),
    },
  ];
  private getUserId(): number {
    const lastUserId = Math.max(...this.users.map((user) => user.id)) + 1;
    return lastUserId;
  }

  getUsers(): UserInterface[] {
    // console.log(this.configService.get<string>('DATABASE_URL'));
    return this.users;
  }

  // @UsePipes(new ValidationPipe({}))
  getUserById(id: number): UserInterface {
    const user = this.users.find((user) => user.id === id);

    if (!user) {
      throw new NotFoundException(`User with id: ${id} not found`);
    }

    return user;
  }

  createUser(userData: CreateUserDto): UserInterface {
    const newUser: UserInterface = {
      id: this.getUserId(),
      name: userData.name,
      age: userData.age,
      email: userData.email,
      createdAt: new Date(),
    };

    this.users.push(newUser);

    return newUser;
  }

  updateUser(id: number, updateData: UpdateUserDto): UserInterface {
    const findUserIndex = this.users.findIndex((user) => user.id === id);

    if (findUserIndex === -1) {
      throw new NotFoundException(`User with id: ${id} not found`);
    }

    this.users[findUserIndex] = {
      ...this.users[findUserIndex],
      ...updateData,
      updatedAt: new Date(),
    };

    return this.users[findUserIndex];
  }

  deleteUser(id: number) {
    console.log('delete user called');
    const currentUserIndex = this.users.findIndex((user) => user.id === id);

    if (currentUserIndex === -1) {
      throw new NotFoundException(`User with id: ${id} not found`);
    }

    return this.users.splice(currentUserIndex, 1);
  }
}
