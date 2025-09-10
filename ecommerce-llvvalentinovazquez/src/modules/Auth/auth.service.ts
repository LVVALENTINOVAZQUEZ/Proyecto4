// src/modules/Auth/auth.service.ts
import { Injectable } from '@nestjs/common';
import { UsersRepository } from '../Users/users.repository';

@Injectable()
export class AuthService {
  constructor(private readonly usersRepository: UsersRepository) {}

  async signIn(email: string, password: string): Promise<string> {
    // No proceder si faltan credenciales
    if (!email || !password) {
      return 'Email y contraseña son obligatorios!';
    }

    // Buscar usuario por email (await porque findByEmail es async)
    const user = await this.usersRepository.findByEmail(email);

    // Responder con un único mensaje si no existe o la password no coincide
    if (!user || user.password !== password) {
      return 'Email o password incorrectos';
    }

    return 'Login exitoso!';
  }
}
