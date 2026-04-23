import { Request, Response } from 'express';
import { CreateWorkout } from '../../application/use-cases/workout/CreateWorkout.js';
import { UpdateWorkout } from '../../application/use-cases/workout/UpdateWorkout.js';
import { DeleteWorkout } from '../../application/use-cases/workout/DeleteWorkout.js';
import { GetWorkouts } from '../../application/use-cases/workout/GetWorkouts.js';
import { AddExerciseToWorkout } from '../../application/use-cases/workout/AddExerciseToWorkout.js';
import { CloneWorkout } from '../../application/use-cases/workout/CloneWorkout.js';
import { ShareWorkout } from '../../application/use-cases/workout/ShareWorkout.js';
import { PrismaWorkoutRepository } from '../../infrastructure/repositories/PrismaWorkoutRepository.js';
import { PrismaExerciseRepository } from '../../infrastructure/repositories/PrismaExerciseRepository.js';
import { AuthenticatedRequest } from '../middlewares/authMiddleware.js';
import {
  CreateWorkoutDTO,
  UpdateWorkoutDTO,
  AddExerciseToWorkoutDTO,
} from '../../application/dtos/WorkoutDTO.js';

export class WorkoutController {
  async create(req: AuthenticatedRequest, res: Response): Promise<void> {
    const userId = req.user!.userId;
    const data: CreateWorkoutDTO = req.body;

    const workoutRepository = new PrismaWorkoutRepository();
    const createWorkout = new CreateWorkout(workoutRepository);

    const workout = await createWorkout.execute(userId, data);

    res.status(201).json({
      status: 'success',
      data: { workout },
    });
  }

  async getAll(req: AuthenticatedRequest, res: Response): Promise<void> {
    const userId = req.user!.userId;

    const workoutRepository = new PrismaWorkoutRepository();
    const getWorkouts = new GetWorkouts(workoutRepository);

    const workouts = await getWorkouts.execute(userId);

    res.status(200).json({
      status: 'success',
      data: { workouts },
    });
  }

  async update(req: AuthenticatedRequest, res: Response): Promise<void> {
    const userId = req.user!.userId;
    const { id } = req.params;
    const data: UpdateWorkoutDTO = req.body;

    const workoutRepository = new PrismaWorkoutRepository();
    const updateWorkout = new UpdateWorkout(workoutRepository);

    const workout = await updateWorkout.execute(id, userId, data);

    res.status(200).json({
      status: 'success',
      data: { workout },
    });
  }

  async delete(req: AuthenticatedRequest, res: Response): Promise<void> {
    const userId = req.user!.userId;
    const { id } = req.params;

    const workoutRepository = new PrismaWorkoutRepository();
    const deleteWorkout = new DeleteWorkout(workoutRepository);

    await deleteWorkout.execute(id, userId);

    res.status(204).send();
  }

  async addExercise(req: AuthenticatedRequest, res: Response): Promise<void> {
    const userId = req.user!.userId;
    const { id } = req.params;
    const data: AddExerciseToWorkoutDTO = req.body;

    const workoutRepository = new PrismaWorkoutRepository();
    const exerciseRepository = new PrismaExerciseRepository();
    const addExerciseToWorkout = new AddExerciseToWorkout(
      workoutRepository,
      exerciseRepository
    );

    const workout = await addExerciseToWorkout.execute(id, userId, data);

    res.status(200).json({
      status: 'success',
      data: { workout },
    });
  }

  async clone(req: Request, res: Response): Promise<void> {
    const authReq = req as AuthenticatedRequest;
    const userId = authReq.user!.userId;
    const { id } = req.params;

    const workoutRepository = new PrismaWorkoutRepository();
    const cloneWorkout = new CloneWorkout(workoutRepository);

    const workout = await cloneWorkout.execute(id, userId);

    res.status(201).json({
      status: 'success',
      data: { workout },
    });
  }

  async share(req: AuthenticatedRequest, res: Response): Promise<void> {
    const userId = req.user!.userId;
    const { id } = req.params;

    const workoutRepository = new PrismaWorkoutRepository();
    const shareWorkout = new ShareWorkout(workoutRepository);

    const result = await shareWorkout.execute(id, userId);

    res.status(200).json({
      status: 'success',
      data: result,
    });
  }
}
