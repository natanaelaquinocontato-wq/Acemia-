import { Response } from 'express';
import { RecordPerformance } from '../../application/use-cases/performance/RecordPerformance.js';
import { GetPerformanceHistory } from '../../application/use-cases/performance/GetPerformanceHistory.js';
import { PrismaPerformanceRepository } from '../../infrastructure/repositories/PrismaPerformanceRepository.js';
import { PrismaExerciseRepository } from '../../infrastructure/repositories/PrismaExerciseRepository.js';
import { AuthenticatedRequest } from '../middlewares/authMiddleware.js';
import { RecordPerformanceDTO } from '../../application/dtos/PerformanceDTO.js';

export class PerformanceController {
  async record(req: AuthenticatedRequest, res: Response): Promise<void> {
    const userId = req.user!.userId;
    const data: RecordPerformanceDTO = req.body;

    const performanceRepository = new PrismaPerformanceRepository();
    const exerciseRepository = new PrismaExerciseRepository();
    const recordPerformance = new RecordPerformance(
      performanceRepository,
      exerciseRepository
    );

    const performance = await recordPerformance.execute(userId, data);

    res.status(201).json({
      status: 'success',
      data: { performance },
    });
  }

  async getHistory(req: AuthenticatedRequest, res: Response): Promise<void> {
    const userId = req.user!.userId;
    const { exerciseId, startDate, endDate, limit } = req.query;

    const performanceRepository = new PrismaPerformanceRepository();
    const getPerformanceHistory = new GetPerformanceHistory(performanceRepository);

    const performances = await getPerformanceHistory.execute(userId, {
      exerciseId: exerciseId as string | undefined,
      startDate: startDate as string | undefined,
      endDate: endDate as string | undefined,
      limit: limit ? parseInt(limit as string, 10) : undefined,
    });

    res.status(200).json({
      status: 'success',
      data: { performances },
    });
  }
}
