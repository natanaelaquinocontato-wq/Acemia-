import { Router } from 'express';
import { UserController } from '../controllers/UserController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';

const router = Router();
const userController = new UserController();

/**
 * @route GET /users/me
 * @desc Obter perfil do usuário autenticado
 * @access Private
 */
router.get(
  '/me',
  authMiddleware,
  (req, res, next) => {
    userController.getProfile(req, res).catch(next);
  }
);

export default router;
