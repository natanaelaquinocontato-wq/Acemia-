import { Request, Response } from 'express';
import { CreateExercise } from '../../application/use-cases/exercise/CreateExercise.js';
import { GetExercises } from '../../application/use-cases/exercise/GetExercises.js';
import { PrismaExerciseRepository } from '../../infrastructure/repositories/PrismaExerciseRepository.js';
import { CreateExerciseDTO } from '../../application/dtos/ExerciseDTO.js';

export class ExerciseController {
  async create(req: Request, res: Response): Promise<void> {
    const data: CreateExerciseDTO = req.body;

    const exerciseRepository = new PrismaExerciseRepository();
    const createExercise = new CreateExercise(exerciseRepository);

    const exercise = await createExercise.execute(data);

    res.status(201).json({
      status: 'success',
      data: { exercise },
    });
  }

  async getAll(_req: Request, res: Response): Promise<void> {
    const exerciseRepository = new PrismaExerciseRepository();
    const getExercises = new GetExercises(exerciseRepository);

    const exercises = await getExercises.execute();

    res.status(200).json({
      status: 'success',
      data: { exercises },
    });
  }
}
