import { Request, Response } from 'express';
import { RegisterUser } from '../../application/use-cases/user/RegisterUser.js';
import { LoginUser } from '../../application/use-cases/user/LoginUser.js';
import { PrismaUserRepository } from '../../infrastructure/repositories/PrismaUserRepository.js';
import { BcryptHashProvider } from '../../infrastructure/auth/BcryptHashProvider.js';
import { JwtTokenProvider } from '../../infrastructure/auth/JwtTokenProvider.js';
import { RegisterUserDTO, LoginUserDTO } from '../../application/dtos/UserDTO.js';

export class AuthController {
  async register(req: Request, res: Response): Promise<void> {
    const data: RegisterUserDTO = req.body;

    const userRepository = new PrismaUserRepository();
    const hashProvider = new BcryptHashProvider();
    const registerUser = new RegisterUser(userRepository, hashProvider);

    const user = await registerUser.execute(data);

    res.status(201).json({
      status: 'success',
      data: { user },
    });
  }

  async login(req: Request, res: Response): Promise<void> {
    const data: LoginUserDTO = req.body;

    const userRepository = new PrismaUserRepository();
    const hashProvider = new BcryptHashProvider();
    const tokenProvider = new JwtTokenProvider();
    const loginUser = new LoginUser(userRepository, hashProvider, tokenProvider);

    const result = await loginUser.execute(data);

    res.status(200).json({
      status: 'success',
      data: result,
    });
  }
}
