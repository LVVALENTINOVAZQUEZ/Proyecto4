import { Injectable } from "@nestjs/common";
import { UsersRepository, UserWithOrdersSummary } from "./users.repository";
import { User } from "./users.entity";
import { CreateUserDto } from "./dto/create-user.dto";

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  async findAll(page: number, limit: number): Promise<Omit<User, 'password'>[]> {
    const allUsers = await this.usersRepository.findAll(page, limit);
    return allUsers.map(({ password, ...rest }) => rest);
  }

async addOne(createUserDto: CreateUserDto): Promise<string> {
  const newUser = await this.usersRepository.addOne(createUserDto);
  return `Nuevo usuario creado con #${newUser.id}`;
}


  async findOne(id: string): Promise<UserWithOrdersSummary | string> {
    return this.usersRepository.findOne(id);
  }

  async update(id: string, updateUser: Partial<User>

  ): Promise<string | UserWithOrdersSummary> {
    return this.usersRepository.update(id, updateUser);
  }

  async remove(id: string): Promise<string> {
    return this.usersRepository.delete(id);
  }
}