// src/modules/Auth/auth.service.ts
import { Injectable } from '@nestjs/common';
import { UsersRepository } from '../Users/users.repository';
import { CreateUserDto } from '../Users/dto/create-user.dto';
import * as bcrypt from 'bcrypt'
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {

  constructor(
    private readonly usersRepository: UsersRepository,
    private jwtService: JwtService
  ) {}



  async signUp(newUser: CreateUserDto) {
    const foundUser = await this.usersRepository.findByEmail(newUser.email)
   
    if (foundUser) {
      return 'El usuario ya existe!'
    }

    if (newUser.password !== newUser.confirmPassword) {
      throw new Error('Las contraseñas no coinciden!')
    }

    const hashedPassword = await bcrypt.hash(newUser.password, 10)

    if (!hashedPassword) {
      return 'Hubo un error al hashear el password!'
    }

    await this.usersRepository.addOne({
      ...newUser,
      password: hashedPassword,
    })

    const { password, confirmPassword, ...userwithoutPass } = newUser

    return userwithoutPass
  
  }


  async signIn(email: string, password: string) {
    const userFound = await this.usersRepository.findByEmail(email)
    if (!userFound) {
      return 'Credenciales no válidas!'
    }
    const isPasswordMatch = await bcrypt.compare(password, userFound?.password)
     
    if (!isPasswordMatch){
      return 'Credenciales no válidas!'
    }

    const userPayload = {
      id: userFound.id,
      email: userFound.email,
      isAdmin: userFound.isAdmin,
    }

    const token = this.jwtService.sign(userPayload)
    return {
      token,
      message: 'Usuario loguead exitosamente!',
    }
  }
  
}

//   // No proceder si faltan credenciales
  //   if (!email || !password) {
  //     return 'Email y contraseña son obligatorios!';
  //   }

  //   // Buscar usuario por email (await porque findByEmail es async)
  //   const user = await this.usersRepository.findByEmail(email);

  //   // Responder con un único mensaje si no existe o la password no coincide
  //   if (!user || user.password !== password) {
  //     return 'Email o password incorrectos';
  //   }

  //   return 'Login exitoso!';
  // }