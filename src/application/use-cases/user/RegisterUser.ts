import { User } from '../../../domain/entities/User.js';
import { Email } from '../../../domain/value-objects/Email.js';
import { CREF } from '../../../domain/value-objects/CREF.js';
import { IUserRepository } from '../../../domain/repositories/IUserRepository.js';
import { RegisterUserDTO, UserResponseDTO } from '../../dtos/UserDTO.js';
import { AppError } from '../../../shared/errors/AppError.js';
import { IHashProvider } from '../../../infrastructure/auth/IHashProvider.js';

export class RegisterUser {
  constructor(
    private userRepository: IUserRepository,
    private hashProvider: IHashProvider
  ) {}

  async execute(data: RegisterUserDTO): Promise<UserResponseDTO> {
    // Verificar se email já existe
    const emailExists = await this.userRepository.existsByEmail(data.email);
    if (emailExists) {
      throw new AppError('Email já está em uso', 409);
    }

    // Criar value objects
    const email = Email.create(data.email);
    const cref = data.cref ? CREF.create(data.cref) : undefined;

    // Hash da senha
    const hashedPassword = await this.hashProvider.hash(data.senha);

    // Criar entidade User
    const user = User.create({
      nome: data.nome,
      email,
      senha: hashedPassword,
      tipo: data.tipo,
      cref,
      verificado: false,
    });

    // Persistir
    const createdUser = await this.userRepository.create(user);

    return {
      id: createdUser.id,
      nome: createdUser.nome,
      email: createdUser.email.value,
      tipo: createdUser.tipo,
      cref: createdUser.cref?.value,
      verificado: createdUser.verificado,
      createdAt: createdUser.createdAt,
    };
  }
}
