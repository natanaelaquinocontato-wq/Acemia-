import { Router } from 'express';
import { PerformanceController } from '../controllers/PerformanceController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';
import { validate } from '../middlewares/validateMiddleware.js';
import { RecordPerformanceSchema } from '../../application/dtos/PerformanceDTO.js';

const router = Router();
const performanceController = new PerformanceController();

// Todas as rotas de performance requerem autenticação
router.use(authMiddleware);

/**
 * @route POST /performance
 * @desc Registrar performance (carga, repetições)
 * @access Private
 */
router.post(
  '/',
  validate(RecordPerformanceSchema),
  (req, res, next) => {
    performanceController.record(req, res).catch(next);
  }
);

/**
 * @route GET /performance/history
 * @desc Obter histórico de performance do usuário
 * @access Private
 * @query exerciseId - Filtrar por exercício (opcional)
 * @query startDate - Data inicial (opcional)
 * @query endDate - Data final (opcional)
 * @query limit - Limite de resultados (opcional)
 */
router.get('/history', (req, res, next) => {
  performanceController.getHistory(req, res).catch(next);
});

export default router;
