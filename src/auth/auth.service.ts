import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity.js';
import { RegisterUserDto } from './dto/register.user.dto.js';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async registerUser(registerUser: RegisterUserDto) {
    const existingUser = await this.userRepository.findOne({
      where: {
        email: registerUser.email,
      },
    });

    if (existingUser) {
      throw new ConflictException(
        'User already exist. Please, proceed to the login page to gain access to your account!',
      );
    }

    const user = this.userRepository.create({
      name: registerUser.name,
      email: registerUser.email,
      password: registerUser.password,
    });

    const newlyRegisterUser = await this.userRepository.save(user);

    const { password, posts, ...rest } = newlyRegisterUser;

    return rest;
  }
}
