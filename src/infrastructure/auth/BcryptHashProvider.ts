import bcrypt from 'bcrypt';
import { IHashProvider } from './IHashProvider.js';

export class BcryptHashProvider implements IHashProvider {
  private readonly saltRounds: number;

  constructor(saltRounds?: number) {
    this.saltRounds = saltRounds ?? parseInt(process.env.BCRYPT_SALT_ROUNDS ?? '10', 10);
  }

  async hash(value: string): Promise<string> {
    return bcrypt.hash(value, this.saltRounds);
  }

  async compare(value: string, hashedValue: string): Promise<boolean> {
    return bcrypt.compare(value, hashedValue);
  }
}
