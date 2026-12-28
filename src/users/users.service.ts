import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { CreateUserDto, UpdateUserDto } from './dto/create-user.dto.js';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../auth/entities/user.entity.js';

@Injectable()
export class UsersService {
  private readonly logger = new Logger(UsersService.name, {
    timestamp: true,
  });

  constructor(
    private readonly configService: ConfigService,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async getUsers(): Promise<User[]> {
    return await this.userRepository.find();
  }

  // @UsePipes(new ValidationPipe({}))
  async getUserById(id: number): Promise<User> {
    const user = await this.userRepository.findOneBy({ id });

    if (!user) {
      this.logger.log(`User with id: ${id} not found`);
      throw new NotFoundException(`User with id: ${id} not found`);
    }

    return user;
  }

  async createUser(userData: CreateUserDto): Promise<User> {
    const newlyCreatedUser = this.userRepository.create({
      name: userData.name,
      age: userData.age,
      email: userData.email,
    });

    return await this.userRepository.save(newlyCreatedUser);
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

    return await this.userRepository.save(user);
  }

  async deleteUser(id: number) {
    await this.getUserById(id);
    return await this.userRepository.delete({ id });
  }
}
