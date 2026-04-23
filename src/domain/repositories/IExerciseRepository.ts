import { Exercise } from '../entities/Exercise.js';

export interface IExerciseRepository {
  create(exercise: Exercise): Promise<Exercise>;
  findById(id: string): Promise<Exercise | null>;
  findAll(): Promise<Exercise[]>;
  update(exercise: Exercise): Promise<Exercise>;
  delete(id: string): Promise<void>;
  findByName(nome: string): Promise<Exercise | null>;
}
