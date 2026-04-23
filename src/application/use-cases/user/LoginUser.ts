import { IUserRepository } from '../../../domain/repositories/IUserRepository.js';
import { LoginUserDTO, AuthResponseDTO } from '../../dtos/UserDTO.js';
import { AppError } from '../../../shared/errors/AppError.js';
import { IHashProvider } from '../../../infrastructure/auth/IHashProvider.js';
import { ITokenProvider } from '../../../infrastructure/auth/ITokenProvider.js';

export class LoginUser {
  constructor(
    private userRepository: IUserRepository,
    private hashProvider: IHashProvider,
    private tokenProvider: ITokenProvider
  ) {}

  async execute(data: LoginUserDTO): Promise<AuthResponseDTO> {
    // Buscar usuário por email
    const user = await this.userRepository.findByEmail(data.email);
    if (!user) {
      throw new AppError('Credenciais inválidas', 401);
    }

    // Verificar senha
    const passwordMatch = await this.hashProvider.compare(data.senha, user.senha);
    if (!passwordMatch) {
      throw new AppError('Credenciais inválidas', 401);
    }

    // Gerar token JWT
    const token = this.tokenProvider.generate({
      userId: user.id,
      email: user.email.value,
      tipo: user.tipo,
    });

    return {
      user: {
        id: user.id,
        nome: user.nome,
        email: user.email.value,
        tipo: user.tipo,
        cref: user.cref?.value,
        verificado: user.verificado,
        createdAt: user.createdAt,
      },
      token,
    };
  }
}
