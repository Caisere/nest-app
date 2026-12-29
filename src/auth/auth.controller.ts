import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { LoginUserDto, RegisterUserDto } from './dto/register.user.dto.js';
import { AuthService } from './auth.service.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authServices: AuthService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  regiserUser(@Body() userDetail: RegisterUserDto) {
    return this.authServices.registerUser(userDetail);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  loginUser(@Body() loginDetails: LoginUserDto) {
    return this.authServices.loginUser(loginDetails);
  }
}
