import { IWorkoutRepository } from '../../../domain/repositories/IWorkoutRepository.js';
import { UpdateWorkoutDTO, WorkoutResponseDTO } from '../../dtos/WorkoutDTO.js';
import { AppError } from '../../../shared/errors/AppError.js';

export class UpdateWorkout {
  constructor(private workoutRepository: IWorkoutRepository) {}

  async execute(
    workoutId: string,
    userId: string,
    data: UpdateWorkoutDTO
  ): Promise<WorkoutResponseDTO> {
    const workout = await this.workoutRepository.findById(workoutId);

    if (!workout) {
      throw new AppError('Treino não encontrado', 404);
    }

    if (workout.userId !== userId) {
      throw new AppError('Não autorizado a editar este treino', 403);
    }

    workout.atualizar({
      nome: data.nome,
      data: data.data ? new Date(data.data) : undefined,
    });

    const updatedWorkout = await this.workoutRepository.update(workout);

    return {
      id: updatedWorkout.id,
      nome: updatedWorkout.nome,
      data: updatedWorkout.data,
      userId: updatedWorkout.userId,
      isClone: updatedWorkout.isClone,
      originalWorkoutId: updatedWorkout.originalWorkoutId,
      cloneCount: updatedWorkout.cloneCount,
      exercises: updatedWorkout.exercises.map((e) => ({
        exerciseId: e.exerciseId,
        series: e.series,
        repeticoes: e.repeticoes,
        ordem: e.ordem,
      })),
      createdAt: updatedWorkout.createdAt,
      updatedAt: updatedWorkout.updatedAt,
    };
  }
}
