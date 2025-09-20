import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './users.entity';

// Exportamos el tipo para usarlo también en el servicio
export type UserWithOrdersSummary = Omit<User, 'password' | 'isAdmin' | 'orders'> & {
  orders: { id: string; date: Date }[];
};

@Injectable()
export class UsersRepository {
  usersRepository: any;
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
  // async addOne(newUser: User): Promise<User> {
  //   const user = this.usersRepo.create(newUser);
  //   return this.usersRepo.save(user);
  // }

  async update(id: string, updatedUser: Partial<User>): Promise<string> {
    await this.usersRepo.update(id, updatedUser);
    return `Usuario #${id} actualizado`;
//  await this.usersRepository.update(id, updatedUser);

//   const updatedUserEntity = await this.usersRepository.findOneBy({ id });

//   const { password, isAdmin, ...userWithoutPassword } = updatedUserEntity;

//   return userWithoutPassword;

  }
//recuperar el usuario que ya se actualizó para poder mostrar lo que se actualizó, 
//sacar la propiedad password e isAdmin y devolver el usuario actualizado sin esas propiedades
  async delete(id: string): Promise<string> {
    await this.usersRepo.delete(id);
    return `Usuario #${id} eliminado`;
  }
}





























// users.repository.ts
// import { Injectable } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Repository } from 'typeorm';
// import { User } from './users.entity';

// @Injectable()
// export class UsersRepository {
//   constructor(
//     @InjectRepository(User)
//     private readonly usersRepo: Repository<User>,
//   ) {}

//   async findAll(page: number = 1, limit: number = 5): Promise<User[]> {
//     return this.usersRepo.find({
//       skip: (page - 1) * limit,
//       take: limit,
//       relations: ['orders'],
//     });
//   }

//   async findOne(id: string): Promise<User | null> {
//     return this.usersRepo.findOne({
//       where: { id },
//       relations: ['orders'],
//     });
//   }

//   async findByEmail(email: string): Promise<User | null> {
//     return this.usersRepo.findOne({
//       where: { email },
//       relations: ['orders'],
//     });
//   }

//   async addOne(newUser: User): Promise<User> {
//     const user = this.usersRepo.create(newUser);
//     return this.usersRepo.save(user);
//   }

//   async update(id: string, updatedUser: Partial<User>): Promise<string> {
//     await this.usersRepo.update(id, updatedUser);
//     return `Usuario #${id} actualizado`;
//   }

//   async delete(id: string): Promise<string> {
//     await this.usersRepo.delete(id);
//     return `Usuario #${id} eliminado`;
//   }
// }