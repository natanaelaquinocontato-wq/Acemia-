import { Workout, WorkoutExerciseData } from '../../../domain/entities/Workout.js';
import { IWorkoutRepository } from '../../../domain/repositories/IWorkoutRepository.js';

export class InMemoryWorkoutRepository implements IWorkoutRepository {
  public workouts: Workout[] = [];

  async create(workout: Workout): Promise<Workout> {
    this.workouts.push(workout);
    return workout;
  }

  async findById(id: string): Promise<Workout | null> {
    return this.workouts.find((workout) => workout.id === id) || null;
  }

  async findByUserId(userId: string): Promise<Workout[]> {
    return this.workouts.filter((workout) => workout.userId === userId);
  }

  async update(workout: Workout): Promise<Workout> {
    const index = this.workouts.findIndex((w) => w.id === workout.id);
    if (index !== -1) {
      this.workouts[index] = workout;
    }
    return workout;
  }

  async delete(id: string): Promise<void> {
    const index = this.workouts.findIndex((workout) => workout.id === id);
    if (index !== -1) {
      this.workouts.splice(index, 1);
    }
  }

  async addExercise(workoutId: string, exercise: WorkoutExerciseData): Promise<void> {
    const workout = await this.findById(workoutId);
    if (workout) {
      workout.addExercise(exercise);
    }
  }

  async removeExercise(workoutId: string, exerciseId: string): Promise<void> {
    const workout = await this.findById(workoutId);
    if (workout) {
      workout.removeExercise(exerciseId);
    }
  }

  async incrementCloneCount(id: string): Promise<void> {
    const workout = await this.findById(id);
    if (workout) {
      workout.incrementCloneCount();
    }
  }

  clear(): void {
    this.workouts = [];
  }
}
