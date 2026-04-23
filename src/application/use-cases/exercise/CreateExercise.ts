import { Exercise } from '../../../domain/entities/Exercise.js';
import { IExerciseRepository } from '../../../domain/repositories/IExerciseRepository.js';
import { CreateExerciseDTO, ExerciseResponseDTO } from '../../dtos/ExerciseDTO.js';

export class CreateExercise {
  constructor(private exerciseRepository: IExerciseRepository) {}

  async execute(data: CreateExerciseDTO): Promise<ExerciseResponseDTO> {
    const exercise = Exercise.create({
      nome: data.nome,
      descricao: data.descricao,
      gifUrl: data.gifUrl,
    });

    const createdExercise = await this.exerciseRepository.create(exercise);

    return {
      id: createdExercise.id,
      nome: createdExercise.nome,
      descricao: createdExercise.descricao,
      gifUrl: createdExercise.gifUrl,
      createdAt: createdExercise.createdAt,
      updatedAt: createdExercise.updatedAt,
    };
  }
}
