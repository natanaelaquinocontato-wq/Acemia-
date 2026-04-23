import { Router } from 'express';
import { ExerciseController } from '../controllers/ExerciseController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';
import { validate } from '../middlewares/validateMiddleware.js';
import { CreateExerciseSchema } from '../../application/dtos/ExerciseDTO.js';

const router = Router();
const exerciseController = new ExerciseController();

/**
 * @route POST /exercises
 * @desc Criar novo exercício
 * @access Private
 */
router.post(
  '/',
  authMiddleware,
  validate(CreateExerciseSchema),
  (req, res, next) => {
    exerciseController.create(req, res).catch(next);
  }
);

/**
 * @route GET /exercises
 * @desc Listar todos os exercícios
 * @access Private
 */
router.get('/', authMiddleware, (req, res, next) => {
  exerciseController.getAll(req, res).catch(next);
});

export default router;
