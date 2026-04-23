import jwt from 'jsonwebtoken';
import { ITokenProvider, TokenPayload } from './ITokenProvider.js';
import { AppError } from '../../shared/errors/AppError.js';

export class JwtTokenProvider implements ITokenProvider {
  private readonly secret: string;
  private readonly expiresIn: string;

  constructor() {
    this.secret = process.env.JWT_SECRET ?? 'default-secret-change-in-production';
    this.expiresIn = process.env.JWT_EXPIRES_IN ?? '7d';
  }

  generate(payload: TokenPayload): string {
    return jwt.sign(payload, this.secret, {
      expiresIn: this.expiresIn,
    });
  }

  verify(token: string): TokenPayload {
    try {
      const decoded = jwt.verify(token, this.secret) as TokenPayload;
      return decoded;
    } catch {
      throw new AppError('Token inválido ou expirado', 401);
    }
  }
}
