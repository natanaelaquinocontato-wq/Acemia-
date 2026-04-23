import { User, UserType } from '../../domain/entities/User.js';
import { Email } from '../../domain/value-objects/Email.js';
import { CREF } from '../../domain/value-objects/CREF.js';
import { IUserRepository } from '../../domain/repositories/IUserRepository.js';
import prisma from '../database/prisma.js';

export class PrismaUserRepository implements IUserRepository {
  async create(user: User): Promise<User> {
    const created = await prisma.user.create({
      data: {
        id: user.id,
        nome: user.nome,
        email: user.email.value,
        senha: user.senha,
        tipo: user.tipo,
        cref: user.cref?.value,
        verificado: user.verificado,
      },
    });

    return this.toDomain(created);
  }

  async findById(id: string): Promise<User | null> {
    const user = await prisma.user.findUnique({
      where: { id },
    });

    if (!user) return null;
    return this.toDomain(user);
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (!user) return null;
    return this.toDomain(user);
  }

  async update(user: User): Promise<User> {
    const updated = await prisma.user.update({
      where: { id: user.id },
      data: {
        nome: user.nome,
        email: user.email.value,
        senha: user.senha,
        tipo: user.tipo,
        cref: user.cref?.value,
        verificado: user.verificado,
      },
    });

    return this.toDomain(updated);
  }

  async delete(id: string): Promise<void> {
    await prisma.user.delete({
      where: { id },
    });
  }

  async existsByEmail(email: string): Promise<boolean> {
    const count = await prisma.user.count({
      where: { email: email.toLowerCase() },
    });
    return count > 0;
  }

  private toDomain(raw: {
    id: string;
    nome: string;
    email: string;
    senha: string;
    tipo: string;
    cref: string | null;
    verificado: boolean;
    createdAt: Date;
    updatedAt: Date;
  }): User {
    return User.create(
      {
        nome: raw.nome,
        email: Email.create(raw.email),
        senha: raw.senha,
        tipo: raw.tipo as UserType,
        cref: raw.cref ? CREF.create(raw.cref) : undefined,
        verificado: raw.verificado,
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,
      },
      raw.id
    );
  }
}
