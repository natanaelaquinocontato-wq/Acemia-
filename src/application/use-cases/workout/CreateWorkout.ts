import { Workout } from '../../../domain/entities/Workout.js';
import { IWorkoutRepository } from '../../../domain/repositories/IWorkoutRepository.js';
import { CreateWorkoutDTO, WorkoutResponseDTO } from '../../dtos/WorkoutDTO.js';

export class CreateWorkout {
  constructor(private workoutRepository: IWorkoutRepository) {}

  async execute(userId: string, data: CreateWorkoutDTO): Promise<WorkoutResponseDTO> {
    const workout = Workout.create({
      nome: data.nome,
      data: data.data ? new Date(data.data) : new Date(),
      userId,
      isClone: false,
      cloneCount: 0,
      exercises: [],
    });

    const createdWorkout = await this.workoutRepository.create(workout);

    return {
      id: createdWorkout.id,
      nome: createdWorkout.nome,
      data: createdWorkout.data,
      userId: createdWorkout.userId,
      isClone: createdWorkout.isClone,
      originalWorkoutId: createdWorkout.originalWorkoutId,
      cloneCount: createdWorkout.cloneCount,
      exercises: createdWorkout.exercises.map((e) => ({
        exerciseId: e.exerciseId,
        series: e.series,
        repeticoes: e.repeticoes,
        ordem: e.ordem,
      })),
      createdAt: createdWorkout.createdAt,
      updatedAt: createdWorkout.updatedAt,
    };
  }
}
