import { Exercise } from '../../../domain/entities/Exercise.js';
import { IExerciseRepository } from '../../../domain/repositories/IExerciseRepository.js';

export class InMemoryExerciseRepository implements IExerciseRepository {
  public exercises: Exercise[] = [];

  async create(exercise: Exercise): Promise<Exercise> {
    this.exercises.push(exercise);
    return exercise;
  }

  async findById(id: string): Promise<Exercise | null> {
    return this.exercises.find((exercise) => exercise.id === id) || null;
  }

  async findAll(): Promise<Exercise[]> {
    return [...this.exercises];
  }

  async update(exercise: Exercise): Promise<Exercise> {
    const index = this.exercises.findIndex((e) => e.id === exercise.id);
    if (index !== -1) {
      this.exercises[index] = exercise;
    }
    return exercise;
  }

  async delete(id: string): Promise<void> {
    const index = this.exercises.findIndex((exercise) => exercise.id === id);
    if (index !== -1) {
      this.exercises.splice(index, 1);
    }
  }

  async findByName(nome: string): Promise<Exercise | null> {
    return (
      this.exercises.find(
        (exercise) => exercise.nome.toLowerCase() === nome.toLowerCase()
      ) || null
    );
  }

  clear(): void {
    this.exercises = [];
  }
}
