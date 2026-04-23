import { Performance } from '../../../domain/entities/Performance.js';
import { IPerformanceRepository } from '../../../domain/repositories/IPerformanceRepository.js';
import { IExerciseRepository } from '../../../domain/repositories/IExerciseRepository.js';
import { RecordPerformanceDTO, PerformanceResponseDTO } from '../../dtos/PerformanceDTO.js';
import { AppError } from '../../../shared/errors/AppError.js';

export class RecordPerformance {
  constructor(
    private performanceRepository: IPerformanceRepository,
    private exerciseRepository: IExerciseRepository
  ) {}

  async execute(
    userId: string,
    data: RecordPerformanceDTO
  ): Promise<PerformanceResponseDTO> {
    // Verificar se exercício existe
    const exercise = await this.exerciseRepository.findById(data.exerciseId);
    if (!exercise) {
      throw new AppError('Exercício não encontrado', 404);
    }

    const performance = Performance.create({
      userId,
      exerciseId: data.exerciseId,
      carga: data.carga,
      repeticoes: data.repeticoes,
      data: data.data ? new Date(data.data) : new Date(),
    });

    const createdPerformance = await this.performanceRepository.create(performance);

    return {
      id: createdPerformance.id,
      userId: createdPerformance.userId,
      exerciseId: createdPerformance.exerciseId,
      exerciseName: exercise.nome,
      carga: createdPerformance.carga,
      repeticoes: createdPerformance.repeticoes,
      data: createdPerformance.data,
      createdAt: createdPerformance.createdAt,
    };
  }
}
