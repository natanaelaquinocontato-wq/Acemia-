import { IPerformanceRepository } from '../../../domain/repositories/IPerformanceRepository.js';
import { PerformanceResponseDTO } from '../../dtos/PerformanceDTO.js';

export interface GetPerformanceHistoryParams {
  exerciseId?: string;
  startDate?: string;
  endDate?: string;
  limit?: number;
}

export class GetPerformanceHistory {
  constructor(private performanceRepository: IPerformanceRepository) {}

  async execute(
    userId: string,
    params?: GetPerformanceHistoryParams
  ): Promise<PerformanceResponseDTO[]> {
    const performances = await this.performanceRepository.findWithFilters({
      userId,
      exerciseId: params?.exerciseId,
      startDate: params?.startDate ? new Date(params.startDate) : undefined,
      endDate: params?.endDate ? new Date(params.endDate) : undefined,
    });

    // Aplicar limite se especificado
    const limitedPerformances = params?.limit
      ? performances.slice(0, params.limit)
      : performances;

    return limitedPerformances.map((performance) => ({
      id: performance.id,
      userId: performance.userId,
      exerciseId: performance.exerciseId,
      carga: performance.carga,
      repeticoes: performance.repeticoes,
      data: performance.data,
      createdAt: performance.createdAt,
    }));
  }
}
