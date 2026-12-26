import {
  IsEmail,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

export class CreateUserDto {
  @IsNotEmpty({ message: 'name field cannot be empty' })
  @IsString({ message: 'name must be a string' })
  @MinLength(3, { message: 'name must be more than 3 characters' })
  name: string;

  @IsNotEmpty({ message: 'email field cannot be empty' })
  @IsString({ message: 'email must be a string' })
  @IsEmail()
  @MaxLength(50, { message: 'email must be more than 3 characters' })
  email: string;

  @IsNotEmpty({ message: 'age field cannot be empty' })
  @IsNumber()
  @Min(10, { message: 'user must be more than 10' })
  age: number;
}

export class UpdateUserDto {
  @IsNotEmpty({ message: 'name field cannot be empty' })
  @IsString({ message: 'name must be a string' })
  @MinLength(3, { message: 'name must be more than 3 characters' })
  @IsOptional()
  name: string;

  @IsNotEmpty({ message: 'email field cannot be empty' })
  @IsString({ message: 'email must be a string' })
  @IsEmail()
  @MaxLength(50, { message: 'email must be more than 3 characters' })
  @IsOptional()
  email: string;

  @IsNotEmpty({ message: 'age field cannot be empty' })
  @IsOptional()
  @IsNumber()
  @Min(10, { message: 'user must be more than 10' })
  age: number;
}
