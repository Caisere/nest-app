import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity.js';
import { RegisterUserDto } from './dto/register.user.dto.js';
import { LoginUserDto } from './dto/login.user.dto.js';
import bcrypt from 'bcrypt';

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
      password: await this.hashPassword(registerUser.password),
    });

    const newlyRegisterUser = await this.userRepository.save(user);

    const { password, posts, ...rest } = newlyRegisterUser;

    return rest;
  }

  async loginUser(loginDetails: LoginUserDto) {
    const user = await this.userRepository.findOne({
      where: {
        email: loginDetails.email,
      },
    });

    if (!user || !this.confirmPassword(loginDetails.password, user.password)) {
      throw new NotFoundException('Email or Password invalid');
    }

    const { password, posts, ...rest } = user;

    //TODO: jwt implementation using nest/jwt package

    return rest;
  }

  private async hashPassword(passwword: string): Promise<string> {
    return await bcrypt.hash(passwword, 10);
  }

  private async confirmPassword(
    password: string,
    storedPassword: string,
  ): Promise<boolean> {
    return await bcrypt.compare(password, storedPassword);
  }
}
