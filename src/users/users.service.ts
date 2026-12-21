import { Injectable, NotFoundException } from '@nestjs/common';

export interface User {
  id: number;
  name: string;
  email: string;
  age: number;
  createdAt: Date;
  updatedAt?: Date;
}

@Injectable()
export class UsersService {
  private users: User[] = [
    {
      id: 1,
      name: 'John Doe',
      email: 'johndoe@gmail.com',
      age: 24,
      createdAt: new Date(),
    },
  ];

  getUsers(): User[] {
    return this.users;
  }

  getUserById(id: number): User {
    const user = this.getUsers().find((user) => user.id === id);

    if (!user) {
      throw new NotFoundException(`User with id: ${id} not found`);
    }

    return user;
  }
}
