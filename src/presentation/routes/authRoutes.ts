import { Router } from 'express';
import { AuthController } from '../controllers/AuthController.js';
import { validate } from '../middlewares/validateMiddleware.js';
import { RegisterUserSchema, LoginUserSchema } from '../../application/dtos/UserDTO.js';

const router = Router();
const authController = new AuthController();

/**
 * @route POST /auth/register
 * @desc Registrar novo usuário
 * @access Public
 */
router.post(
  '/register',
  validate(RegisterUserSchema),
  (req, res, next) => {
    authController.register(req, res).catch(next);
  }
);

/**
 * @route POST /auth/login
 * @desc Login de usuário
 * @access Public
 */
router.post(
  '/login',
  validate(LoginUserSchema),
  (req, res, next) => {
    authController.login(req, res).catch(next);
  }
);

export default router;
