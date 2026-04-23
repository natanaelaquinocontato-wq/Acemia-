import { Workout, WorkoutExerciseData } from '../entities/Workout.js';

export interface IWorkoutRepository {
  create(workout: Workout): Promise<Workout>;
  findById(id: string): Promise<Workout | null>;
  findByUserId(userId: string): Promise<Workout[]>;
  update(workout: Workout): Promise<Workout>;
  delete(id: string): Promise<void>;
  addExercise(workoutId: string, exercise: WorkoutExerciseData): Promise<void>;
  removeExercise(workoutId: string, exerciseId: string): Promise<void>;
  incrementCloneCount(id: string): Promise<void>;
}
