import { describe, it, expect, beforeEach } from 'vitest';
import { RegisterUser } from './RegisterUser.js';
import { InMemoryUserRepository } from '../../../infrastructure/repositories/in-memory/InMemoryUserRepository.js';
import { FakeHashProvider } from '../../../infrastructure/auth/FakeHashProvider.js';
import { AppError } from '../../../shared/errors/AppError.js';

describe('RegisterUser', () => {
  let registerUser: RegisterUser;
  let userRepository: InMemoryUserRepository;
  let hashProvider: FakeHashProvider;

  beforeEach(() => {
    userRepository = new InMemoryUserRepository();
    hashProvider = new FakeHashProvider();
    registerUser = new RegisterUser(userRepository, hashProvider);
  });

  it('deve registrar um novo usuario aluno', async () => {
    const result = await registerUser.execute({
      nome: 'John Doe',
      email: 'john@example.com',
      senha: 'password123',
      tipo: 'ALUNO',
    });

    expect(result).toHaveProperty('id');
    expect(result.nome).toBe('John Doe');
    expect(result.email).toBe('john@example.com');
    expect(result.tipo).toBe('ALUNO');
    expect(result.verificado).toBe(false);
    expect(userRepository.users).toHaveLength(1);
  });

  it('deve registrar um novo usuario personal com CREF', async () => {
    const result = await registerUser.execute({
      nome: 'Personal Trainer',
      email: 'personal@example.com',
      senha: 'password123',
      tipo: 'PERSONAL',
      cref: '123456-G/SP',
    });

    expect(result).toHaveProperty('id');
    expect(result.nome).toBe('Personal Trainer');
    expect(result.tipo).toBe('PERSONAL');
    expect(result.cref).toBe('123456-G/SP');
  });

  it('deve lancar erro se email ja estiver em uso', async () => {
    await registerUser.execute({
      nome: 'John Doe',
      email: 'john@example.com',
      senha: 'password123',
      tipo: 'ALUNO',
    });

    await expect(
      registerUser.execute({
        nome: 'Jane Doe',
        email: 'john@example.com',
        senha: 'password456',
        tipo: 'ALUNO',
      })
    ).rejects.toBeInstanceOf(AppError);
  });

  it('deve fazer hash da senha', async () => {
    await registerUser.execute({
      nome: 'John Doe',
      email: 'john@example.com',
      senha: 'password123',
      tipo: 'ALUNO',
    });

    const user = userRepository.users[0];
    expect(user.senha).toBe('hashed_password123');
  });

  it('deve lancar erro para email invalido', async () => {
    await expect(
      registerUser.execute({
        nome: 'John Doe',
        email: 'invalid-email',
        senha: 'password123',
        tipo: 'ALUNO',
      })
    ).rejects.toThrow();
  });
});
