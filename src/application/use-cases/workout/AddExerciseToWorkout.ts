import { IWorkoutRepository } from '../../../domain/repositories/IWorkoutRepository.js';
import { IExerciseRepository } from '../../../domain/repositories/IExerciseRepository.js';
import { AddExerciseToWorkoutDTO, WorkoutResponseDTO } from '../../dtos/WorkoutDTO.js';
import { AppError } from '../../../shared/errors/AppError.js';

export class AddExerciseToWorkout {
  constructor(
    private workoutRepository: IWorkoutRepository,
    private exerciseRepository: IExerciseRepository
  ) {}

  async execute(
    workoutId: string,
    userId: string,
    data: AddExerciseToWorkoutDTO
  ): Promise<WorkoutResponseDTO> {
    const workout = await this.workoutRepository.findById(workoutId);

    if (!workout) {
      throw new AppError('Treino não encontrado', 404);
    }

    if (workout.userId !== userId) {
      throw new AppError('Não autorizado a editar este treino', 403);
    }

    // Verificar se exercício existe
    const exercise = await this.exerciseRepository.findById(data.exerciseId);
    if (!exercise) {
      throw new AppError('Exercício não encontrado', 404);
    }

    // Adicionar exercício ao treino
    await this.workoutRepository.addExercise(workoutId, {
      exerciseId: data.exerciseId,
      series: data.series,
      repeticoes: data.repeticoes,
      ordem: data.ordem ?? workout.exercises.length,
    });

    // Buscar treino atualizado
    const updatedWorkout = await this.workoutRepository.findById(workoutId);

    return {
      id: updatedWorkout!.id,
      nome: updatedWorkout!.nome,
      data: updatedWorkout!.data,
      userId: updatedWorkout!.userId,
      isClone: updatedWorkout!.isClone,
      originalWorkoutId: updatedWorkout!.originalWorkoutId,
      cloneCount: updatedWorkout!.cloneCount,
      exercises: updatedWorkout!.exercises.map((e) => ({
        exerciseId: e.exerciseId,
        series: e.series,
        repeticoes: e.repeticoes,
        ordem: e.ordem,
      })),
      createdAt: updatedWorkout!.createdAt,
      updatedAt: updatedWorkout!.updatedAt,
    };
  }
}
