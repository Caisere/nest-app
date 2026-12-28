import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class RegisterUserDto {
  @IsNotEmpty({ message: 'Name is required! Please provide a name' })
  @IsString({ message: 'Name must be a string' })
  @MinLength(3, { message: 'Name must be greater than 3 characters' })
  @MaxLength(50, { message: 'Name cannot be more than 50 character' })
  name: string;

  @IsEmail({}, { message: 'Please provide a valid email address' })
  @IsNotEmpty({ message: 'Email is required! Please provide a name' })
  email: string;

  @IsNotEmpty({ message: 'Password is required! Please provide a name' })
  @MinLength(6, { message: 'Password must be greater than 6 characters' })
  password: string;
}

export class LoginUserDto {
  @IsEmail({}, { message: 'Please provide a valid email address' })
  @IsNotEmpty({ message: 'Email is requires! Please provide a name' })
  email: string;

  @IsNotEmpty({ message: 'Password is required! Please provide a name' })
  @MinLength(6, { message: 'Password must be greater than 6 characters' })
  password: string;
}
