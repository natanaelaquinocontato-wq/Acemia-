import { IWorkoutRepository } from '../../../domain/repositories/IWorkoutRepository.js';
import { WorkoutResponseDTO } from '../../dtos/WorkoutDTO.js';
import { AppError } from '../../../shared/errors/AppError.js';

export class CloneWorkout {
  constructor(private workoutRepository: IWorkoutRepository) {}

  async execute(workoutId: string, userId: string): Promise<WorkoutResponseDTO> {
    const originalWorkout = await this.workoutRepository.findById(workoutId);

    if (!originalWorkout) {
      throw new AppError('Treino não encontrado', 404);
    }

    // Verificar se treino pode ser clonado (não pode ser clone)
    if (!originalWorkout.canBeShared()) {
      throw new AppError('Treino clonado não pode ser compartilhado', 400);
    }

    // Criar clone do treino
    // Clone copia apenas estrutura (series/repetições), NÃO copia cargas
    const clonedWorkout = originalWorkout.clone(userId);

    // Persistir o clone
    const savedClone = await this.workoutRepository.create(clonedWorkout);

    // Incrementar contador de clones do treino original
    await this.workoutRepository.incrementCloneCount(workoutId);

    return {
      id: savedClone.id,
      nome: savedClone.nome,
      data: savedClone.data,
      userId: savedClone.userId,
      isClone: savedClone.isClone,
      originalWorkoutId: savedClone.originalWorkoutId,
      cloneCount: savedClone.cloneCount,
      exercises: savedClone.exercises.map((e) => ({
        exerciseId: e.exerciseId,
        series: e.series,
        repeticoes: e.repeticoes,
        ordem: e.ordem,
      })),
      createdAt: savedClone.createdAt,
      updatedAt: savedClone.updatedAt,
    };
  }
}
