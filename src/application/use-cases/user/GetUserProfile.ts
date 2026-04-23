import { IUserRepository } from '../../../domain/repositories/IUserRepository.js';
import { UserResponseDTO } from '../../dtos/UserDTO.js';
import { AppError } from '../../../shared/errors/AppError.js';

export class GetUserProfile {
  constructor(private userRepository: IUserRepository) {}

  async execute(userId: string): Promise<UserResponseDTO> {
    const user = await this.userRepository.findById(userId);
    
    if (!user) {
      throw new AppError('Usuário não encontrado', 404);
    }

    return {
      id: user.id,
      nome: user.nome,
      email: user.email.value,
      tipo: user.tipo,
      cref: user.cref?.value,
      verificado: user.verificado,
      createdAt: user.createdAt,
    };
  }
}
