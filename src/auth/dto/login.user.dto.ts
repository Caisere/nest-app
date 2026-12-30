import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class LoginUserDto {
  @IsEmail({}, { message: 'Please provide a valid email address' })
  @IsNotEmpty({ message: 'Email is requires! Please provide a name' })
  email: string;

  @IsNotEmpty({ message: 'Password is required! Please provide a name' })
  @MinLength(6, { message: 'Password must be greater than 6 characters' })
  password: string;
}
