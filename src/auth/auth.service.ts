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

    return user;
  }

  private async hashPassword(passwword: string): Promise<string> {
    // install and use bcrypt for password hashing
    new Promise((resolve) => {
      setTimeout(() => resolve, 150);
    });
    return '';
  }

  private async confirmPassword(
    password: string,
    storedPassword: string,
  ): Promise<boolean> {
    // install and use bcrypt
    new Promise((resolve) => {
      setTimeout(() => resolve, 150);
    });
    return true;
  }
}
