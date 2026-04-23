import { Response } from 'express';
import { GetUserProfile } from '../../application/use-cases/user/GetUserProfile.js';
import { PrismaUserRepository } from '../../infrastructure/repositories/PrismaUserRepository.js';
import { AuthenticatedRequest } from '../middlewares/authMiddleware.js';

export class UserController {
  async getProfile(req: AuthenticatedRequest, res: Response): Promise<void> {
    const userId = req.user!.userId;

    const userRepository = new PrismaUserRepository();
    const getUserProfile = new GetUserProfile(userRepository);

    const user = await getUserProfile.execute(userId);

    res.status(200).json({
      status: 'success',
      data: { user },
    });
  }
}
