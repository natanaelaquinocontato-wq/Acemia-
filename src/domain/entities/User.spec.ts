import { describe, it, expect } from 'vitest';
import { User } from './User.js';
import { Email } from '../value-objects/Email.js';
import { CREF } from '../value-objects/CREF.js';

describe('User Entity', () => {
  it('deve criar um usuario aluno', () => {
    const user = User.create({
      nome: 'John Doe',
      email: Email.create('john@example.com'),
      senha: 'hashed_password',
      tipo: 'ALUNO',
      verificado: false,
    });

    expect(user).toHaveProperty('id');
    expect(user.nome).toBe('John Doe');
    expect(user.email.value).toBe('john@example.com');
    expect(user.tipo).toBe('ALUNO');
    expect(user.verificado).toBe(false);
    expect(user.cref).toBeUndefined();
  });

  it('deve criar um usuario personal com CREF', () => {
    const user = User.create({
      nome: 'Personal Trainer',
      email: Email.create('personal@example.com'),
      senha: 'hashed_password',
      tipo: 'PERSONAL',
      cref: CREF.create('123456-G/SP'),
      verificado: true,
    });

    expect(user.tipo).toBe('PERSONAL');
    expect(user.cref?.value).toBe('123456-G/SP');
  });

  it('deve atualizar o nome do usuario', () => {
    const user = User.create({
      nome: 'John Doe',
      email: Email.create('john@example.com'),
      senha: 'hashed_password',
      tipo: 'ALUNO',
      verificado: false,
    });

    user.updateName('John Smith');
    expect(user.nome).toBe('John Smith');
  });

  it('deve verificar o usuario', () => {
    const user = User.create({
      nome: 'John Doe',
      email: Email.create('john@example.com'),
      senha: 'hashed_password',
      tipo: 'ALUNO',
      verificado: false,
    });

    expect(user.verificado).toBe(false);
    user.verify();
    expect(user.verificado).toBe(true);
  });

  it('deve verificar se usuario e personal', () => {
    const personal = User.create({
      nome: 'Personal',
      email: Email.create('personal@example.com'),
      senha: 'hashed_password',
      tipo: 'PERSONAL',
      verificado: false,
    });

    const aluno = User.create({
      nome: 'Aluno',
      email: Email.create('aluno@example.com'),
      senha: 'hashed_password',
      tipo: 'ALUNO',
      verificado: false,
    });

    expect(personal.isPersonal()).toBe(true);
    expect(aluno.isPersonal()).toBe(false);
  });

  it('deve ter createdAt e updatedAt definidos', () => {
    const user = User.create({
      nome: 'John Doe',
      email: Email.create('john@example.com'),
      senha: 'hashed_password',
      tipo: 'ALUNO',
      verificado: false,
    });

    expect(user.createdAt).toBeInstanceOf(Date);
    expect(user.updatedAt).toBeInstanceOf(Date);
  });
});
