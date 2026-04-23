import { IHashProvider } from './IHashProvider.js';

export class FakeHashProvider implements IHashProvider {
  async hash(payload: string): Promise<string> {
    return `hashed_${payload}`;
  }

  async compare(payload: string, hashed: string): Promise<boolean> {
    return hashed === `hashed_${payload}`;
  }
}
