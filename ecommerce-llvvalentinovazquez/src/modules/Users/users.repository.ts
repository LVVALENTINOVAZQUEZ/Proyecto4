import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './users.entity';
import * as bcrypt from 'bcrypt';


export type UserWithOrdersSummary = Omit<User, 'password' | 'isAdmin' | 'orders'> & {
  orders: { id: string; date: Date }[];
};

@Injectable()
export class UsersRepository {
  usersRepository: any;
  repo: any;
  constructor(
    @InjectRepository(User)
    private readonly usersRepo: Repository<User>,
  ) {}

  async findAll(page: number = 1, limit: number = 5): Promise<User[]> {
    return this.usersRepo.find({
      skip: (page - 1) * limit,
      take: limit,
      relations: ['orders'],
    });
  }

  async findOne(id: string): Promise<UserWithOrdersSummary | string> {
    const user = await this.usersRepo.findOne({
      where: { id },
      relations: {orders: true}
    });

    if (!user) {
      return 'Usuario no encontrado';
    }

    const { password, isAdmin, orders, ...rest } = user;

    return {
      ...rest,
      orders: orders.map(o => ({
        id: o.id,
        date: o.date
      }))
    };
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.usersRepo.findOneBy({
      email
    });
  }
async addOne(newUserData: Partial<User>): Promise<User> {
  const user = this.usersRepo.create(newUserData);
  return this.usersRepo.save(user);
}
  


async update(id: string, updatedUser: Partial<User>): Promise<UserWithOrdersSummary | string> {
  const { confirmPassword, password, ...rest } = updatedUser as any;

  const userData: Partial<User> = { ...rest };

 
  if (password) {
    const saltRounds = 10;
    userData.password = await bcrypt.hash(password, saltRounds);
  }

  await this.usersRepo.update(id, userData);

  const user = await this.usersRepo.findOne({
    where: { id },
    relations: { orders: true }
  });

  if (!user) {
    return 'Usuario no encontrado';
  }

  const { password: _, isAdmin, orders, ...filtered } = user;

  return {
    ...filtered,
    orders: orders?.map(o => ({
      id: o.id,
      date: o.date
    })) || []
  };
}

  async findById(id: string): Promise<User | null> {
    return this.repo.findOne({ where: { id } });
  }

  async updateUser(id: string, data: Partial<User>): Promise<User> {
    await this.repo.update(id, data);
    return this.findById(id); // ahora sí devuelve el usuario actualizado
  }




  async delete(id: string): Promise<string> {
    await this.usersRepo.delete(id);
    return `Usuario #${id} eliminado`;
  }
}





























