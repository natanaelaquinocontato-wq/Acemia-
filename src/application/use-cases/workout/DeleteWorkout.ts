import { IWorkoutRepository } from '../../../domain/repositories/IWorkoutRepository.js';
import { AppError } from '../../../shared/errors/AppError.js';

export class DeleteWorkout {
  constructor(private workoutRepository: IWorkoutRepository) {}

  async execute(workoutId: string, userId: string): Promise<void> {
    const workout = await this.workoutRepository.findById(workoutId);

    if (!workout) {
      throw new AppError('Treino não encontrado', 404);
    }

    if (workout.userId !== userId) {
      throw new AppError('Não autorizado a deletar este treino', 403);
    }

    await this.workoutRepository.delete(workoutId);
  }
}
