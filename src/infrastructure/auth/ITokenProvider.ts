export interface TokenPayload {
  userId: string;
  email: string;
  tipo: 'ALUNO' | 'PERSONAL';
}

export interface ITokenProvider {
  generate(payload: TokenPayload): string;
  verify(token: string): TokenPayload;
}
