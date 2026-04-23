import { Router } from 'express';
import { WorkoutController } from '../controllers/WorkoutController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';
import { validate } from '../middlewares/validateMiddleware.js';
import {
  CreateWorkoutSchema,
  UpdateWorkoutSchema,
  AddExerciseToWorkoutSchema,
} from '../../application/dtos/WorkoutDTO.js';

const router = Router();
const workoutController = new WorkoutController();

// Todas as rotas de workout requerem autenticação
router.use(authMiddleware);

/**
 * @route POST /workouts
 * @desc Criar novo treino
 * @access Private
 */
router.post(
  '/',
  validate(CreateWorkoutSchema),
  (req, res, next) => {
    workoutController.create(req, res).catch(next);
  }
);

/**
 * @route GET /workouts
 * @desc Listar treinos do usuário
 * @access Private
 */
router.get('/', (req, res, next) => {
  workoutController.getAll(req, res).catch(next);
});

/**
 * @route PUT /workouts/:id
 * @desc Atualizar treino
 * @access Private
 */
router.put(
  '/:id',
  validate(UpdateWorkoutSchema),
  (req, res, next) => {
    workoutController.update(req, res).catch(next);
  }
);

/**
 * @route DELETE /workouts/:id
 * @desc Deletar treino
 * @access Private
 */
router.delete('/:id', (req, res, next) => {
  workoutController.delete(req, res).catch(next);
});

/**
 * @route POST /workouts/:id/exercises
 * @desc Adicionar exercício ao treino
 * @access Private
 */
router.post(
  '/:id/exercises',
  validate(AddExerciseToWorkoutSchema),
  (req, res, next) => {
    workoutController.addExercise(req, res).catch(next);
  }
);

/**
 * @route POST /workouts/:id/clone
 * @desc Clonar treino (criar cópia independente)
 * @access Private
 */
router.post('/:id/clone', (req, res, next) => {
  workoutController.clone(req, res).catch(next);
});

/**
 * @route POST /workouts/:id/share
 * @desc Compartilhar treino (gerar link de compartilhamento)
 * @access Private
 */
router.post('/:id/share', (req, res, next) => {
  workoutController.share(req, res).catch(next);
});

export default router;
