import { IWorkoutRepository } from '../../../domain/repositories/IWorkoutRepository.js';
import { AppError } from '../../../shared/errors/AppError.js';

export interface ShareWorkoutResponse {
  shareUrl: string;
  workoutId: string;
  workoutName: string;
}

export class ShareWorkout {
  constructor(private workoutRepository: IWorkoutRepository) {}

  async execute(workoutId: string, userId: string): Promise<ShareWorkoutResponse> {
    const workout = await this.workoutRepository.findById(workoutId);

    if (!workout) {
      throw new AppError('Treino não encontrado', 404);
    }

    if (workout.userId !== userId) {
      throw new AppError('Não autorizado a compartilhar este treino', 403);
    }

    // Verificar se treino pode ser compartilhado (não pode ser clone)
    if (!workout.canBeShared()) {
      throw new AppError('Treino clonado não pode ser compartilhado', 400);
    }

    // Gerar URL de compartilhamento
    // Em produção, isso seria um link mais elaborado
    const shareUrl = `/workouts/${workoutId}/clone`;

    return {
      shareUrl,
      workoutId: workout.id,
      workoutName: workout.nome,
    };
  }
}
