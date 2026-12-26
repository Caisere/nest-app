import { Injectable, Logger, NotFoundException } from '@nestjs/common';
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
  private readonly logger = new Logger(UsersService.name, {
    timestamp: true,
  });
  constructor(
    private readonly configService: ConfigService,

    @InjectRepository(User)
    private readonly userService: Repository<User>,
  ) {}

  async getUsers(): Promise<User[]> {
    return await this.userService.find();
  }

  // @UsePipes(new ValidationPipe({}))
  async getUserById(id: number): Promise<User> {
    const user = await this.userService.findOneBy({ id });

    if (!user) {
      this.logger.log(`User with id: ${id} not found`);
      throw new NotFoundException(`User with id: ${id} not found`);
    }

    return user;
  }

  async createUser(userData: CreateUserDto): Promise<User> {
    const newlyCreatedUser = this.userService.create({
      name: userData.name,
      age: userData.age,
      email: userData.email,
    });

    return await this.userService.save(newlyCreatedUser);
  }

  async updateUser(id: number, updateData: UpdateUserDto): Promise<User> {
    const user = await this.getUserById(id);

    if (updateData.name) {
      user.name = updateData.name;
    }

    if (updateData.email) {
      user.email = updateData.email;
    }

    if (updateData.age) {
      user.age = updateData.age;
    }

    return await this.userService.save(user);
  }

  async deleteUser(id: number) {
    await this.getUserById(id);
    return await this.userService.delete({ id });
  }
}
