import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { RegisterUserDto } from './dto/register.user.dto.js';
import { AuthService } from './auth.service.js';
import { LoginUserDto } from './dto/login.user.dto.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authServices: AuthService) {}

  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  regiserUser(@Body() userDetail: RegisterUserDto) {
    return this.authServices.registerUser(userDetail);
  }

  @Post('login')
  @HttpCode(HttpStatus.CREATED)
  loginUser(@Body() loginDetails: LoginUserDto) {
    return this.authServices.loginUser(loginDetails);
  }
}
