import { IExerciseRepository } from '../../../domain/repositories/IExerciseRepository.js';
import { ExerciseResponseDTO } from '../../dtos/ExerciseDTO.js';

export class GetExercises {
  constructor(private exerciseRepository: IExerciseRepository) {}

  async execute(): Promise<ExerciseResponseDTO[]> {
    const exercises = await this.exerciseRepository.findAll();

    return exercises.map((exercise) => ({
      id: exercise.id,
      nome: exercise.nome,
      descricao: exercise.descricao,
      gifUrl: exercise.gifUrl,
      createdAt: exercise.createdAt,
      updatedAt: exercise.updatedAt,
    }));
  }
}
