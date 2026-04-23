import { describe, it, expect } from 'vitest';
import { Email } from './Email.js';

describe('Email Value Object', () => {
  it('deve criar um email valido', () => {
    const email = Email.create('john@example.com');
    expect(email.value).toBe('john@example.com');
  });

  it('deve lancar erro para email invalido', () => {
    expect(() => Email.create('invalid-email')).toThrow('Email inválido');
  });

  it('deve lancar erro para email vazio', () => {
    expect(() => Email.create('')).toThrow('Email inválido');
  });

  it('deve lancar erro para email sem dominio', () => {
    expect(() => Email.create('john@')).toThrow('Email inválido');
  });

  it('deve lancar erro para email sem @', () => {
    expect(() => Email.create('johnexample.com')).toThrow('Email inválido');
  });

  it('deve aceitar emails com subdominios', () => {
    const email = Email.create('john@mail.example.com');
    expect(email.value).toBe('john@mail.example.com');
  });

  it('deve comparar dois emails iguais', () => {
    const email1 = Email.create('john@example.com');
    const email2 = Email.create('john@example.com');
    expect(email1.equals(email2)).toBe(true);
  });

  it('deve identificar emails diferentes', () => {
    const email1 = Email.create('john@example.com');
    const email2 = Email.create('jane@example.com');
    expect(email1.equals(email2)).toBe(false);
  });
});
