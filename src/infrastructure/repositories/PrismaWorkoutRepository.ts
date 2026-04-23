import { Workout, WorkoutExerciseData } from '../../domain/entities/Workout.js';
import { IWorkoutRepository } from '../../domain/repositories/IWorkoutRepository.js';
import prisma from '../database/prisma.js';

export class PrismaWorkoutRepository implements IWorkoutRepository {
  async create(workout: Workout): Promise<Workout> {
    const created = await prisma.workout.create({
      data: {
        id: workout.id,
        nome: workout.nome,
        data: workout.data,
        userId: workout.userId,
        isClone: workout.isClone,
        originalWorkoutId: workout.originalWorkoutId,
        cloneCount: workout.cloneCount,
        exercises: {
          create: workout.exercises.map((e) => ({
            exerciseId: e.exerciseId,
            series: e.series,
            repeticoes: e.repeticoes,
            ordem: e.ordem,
          })),
        },
      },
      include: {
        exercises: true,
      },
    });

    return this.toDomain(created);
  }

  async findById(id: string): Promise<Workout | null> {
    const workout = await prisma.workout.findUnique({
      where: { id },
      include: {
        exercises: {
          orderBy: { ordem: 'asc' },
        },
      },
    });

    if (!workout) return null;
    return this.toDomain(workout);
  }

  async findByUserId(userId: string): Promise<Workout[]> {
    const workouts = await prisma.workout.findMany({
      where: { userId },
      include: {
        exercises: {
          orderBy: { ordem: 'asc' },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return workouts.map((w) => this.toDomain(w));
  }

  async update(workout: Workout): Promise<Workout> {
    const updated = await prisma.workout.update({
      where: { id: workout.id },
      data: {
        nome: workout.nome,
        data: workout.data,
        cloneCount: workout.cloneCount,
      },
      include: {
        exercises: {
          orderBy: { ordem: 'asc' },
        },
      },
    });

    return this.toDomain(updated);
  }

  async delete(id: string): Promise<void> {
    await prisma.workout.delete({
      where: { id },
    });
  }

  async addExercise(workoutId: string, exercise: WorkoutExerciseData): Promise<void> {
    await prisma.workoutExercise.create({
      data: {
        workoutId,
        exerciseId: exercise.exerciseId,
        series: exercise.series,
        repeticoes: exercise.repeticoes,
        ordem: exercise.ordem,
      },
    });
  }

  async removeExercise(workoutId: string, exerciseId: string): Promise<void> {
    await prisma.workoutExercise.deleteMany({
      where: {
        workoutId,
        exerciseId,
      },
    });
  }

  async incrementCloneCount(id: string): Promise<void> {
    await prisma.workout.update({
      where: { id },
      data: {
        cloneCount: { increment: 1 },
      },
    });
  }

  private toDomain(raw: {
    id: string;
    nome: string;
    data: Date;
    userId: string;
    isClone: boolean;
    originalWorkoutId: string | null;
    cloneCount: number;
    createdAt: Date;
    updatedAt: Date;
    exercises: Array<{
      exerciseId: string;
      series: number;
      repeticoes: number;
      ordem: number;
    }>;
  }): Workout {
    return Workout.create(
      {
        nome: raw.nome,
        data: raw.data,
        userId: raw.userId,
        isClone: raw.isClone,
        originalWorkoutId: raw.originalWorkoutId ?? undefined,
        cloneCount: raw.cloneCount,
        exercises: raw.exercises.map((e) => ({
          exerciseId: e.exerciseId,
          series: e.series,
          repeticoes: e.repeticoes,
          ordem: e.ordem,
        })),
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,
      },
      raw.id
    );
  }
}
