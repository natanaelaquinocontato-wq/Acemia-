import { IWorkoutRepository } from '../../../domain/repositories/IWorkoutRepository.js';
import { WorkoutResponseDTO } from '../../dtos/WorkoutDTO.js';

export class GetWorkouts {
  constructor(private workoutRepository: IWorkoutRepository) {}

  async execute(userId: string): Promise<WorkoutResponseDTO[]> {
    const workouts = await this.workoutRepository.findByUserId(userId);

    return workouts.map((workout) => ({
      id: workout.id,
      nome: workout.nome,
      data: workout.data,
      userId: workout.userId,
      isClone: workout.isClone,
      originalWorkoutId: workout.originalWorkoutId,
      cloneCount: workout.cloneCount,
      exercises: workout.exercises.map((e) => ({
        exerciseId: e.exerciseId,
        series: e.series,
        repeticoes: e.repeticoes,
        ordem: e.ordem,
      })),
      createdAt: workout.createdAt,
      updatedAt: workout.updatedAt,
    }));
  }
}
