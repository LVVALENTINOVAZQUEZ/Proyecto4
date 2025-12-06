import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { UsersRepository, UserWithOrdersSummary } from "./users.repository";
import { User } from "./users.entity";
import { CreateUserDto } from "./dto/create-user.dto";
import { UpdateUserDto } from "./dto/update-user.dto";
import { Role } from "src/enum/roles.enum";

@Injectable()
export class UsersService {
  usersRepo: any;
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

// update(id: string, updateUser: Partial<User>)
// if (isAdmin === id) {
  async updateRole(id: string, role: Role): Promise<User> {
    const user = await this.usersRepo.findById(id);
    if (!user) throw new NotFoundException('Usuario no encontrado');

    return this.usersRepo.updateUser(id, { isAdmin: role === Role.Admin });
  }
async updateUser(id: string, dto: UpdateUserDto): Promise<User> {
    const user = await this.usersRepo.findById(id);
    if (!user) throw new NotFoundException('Usuario no encontrado');

    // Si viene isAdmin en el DTO, lo actualizamos
    if (dto.isAdmin !== undefined) {
      user.isAdmin = dto.isAdmin;
    }

    return this.usersRepo.updateUser(id, user);
  }





  async remove(id: string): Promise<string> {
    return this.usersRepository.delete(id);
  }
}
