import { Exercise } from '../../domain/entities/Exercise.js';
import { IExerciseRepository } from '../../domain/repositories/IExerciseRepository.js';
import prisma from '../database/prisma.js';

export class PrismaExerciseRepository implements IExerciseRepository {
  async create(exercise: Exercise): Promise<Exercise> {
    const created = await prisma.exercise.create({
      data: {
        id: exercise.id,
        nome: exercise.nome,
        descricao: exercise.descricao,
        gifUrl: exercise.gifUrl,
      },
    });

    return this.toDomain(created);
  }

  async findById(id: string): Promise<Exercise | null> {
    const exercise = await prisma.exercise.findUnique({
      where: { id },
    });

    if (!exercise) return null;
    return this.toDomain(exercise);
  }

  async findAll(): Promise<Exercise[]> {
    const exercises = await prisma.exercise.findMany({
      orderBy: { nome: 'asc' },
    });

    return exercises.map((e) => this.toDomain(e));
  }

  async update(exercise: Exercise): Promise<Exercise> {
    const updated = await prisma.exercise.update({
      where: { id: exercise.id },
      data: {
        nome: exercise.nome,
        descricao: exercise.descricao,
        gifUrl: exercise.gifUrl,
      },
    });

    return this.toDomain(updated);
  }

  async delete(id: string): Promise<void> {
    await prisma.exercise.delete({
      where: { id },
    });
  }

  async findByName(nome: string): Promise<Exercise | null> {
    const exercise = await prisma.exercise.findFirst({
      where: {
        nome: {
          equals: nome,
          mode: 'insensitive',
        },
      },
    });

    if (!exercise) return null;
    return this.toDomain(exercise);
  }

  private toDomain(raw: {
    id: string;
    nome: string;
    descricao: string | null;
    gifUrl: string | null;
    createdAt: Date;
    updatedAt: Date;
  }): Exercise {
    return Exercise.create(
      {
        nome: raw.nome,
        descricao: raw.descricao ?? undefined,
        gifUrl: raw.gifUrl ?? undefined,
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,
      },
      raw.id
    );
  }
}
