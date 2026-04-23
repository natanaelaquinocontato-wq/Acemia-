import { Performance } from '../../domain/entities/Performance.js';
import {
  IPerformanceRepository,
  PerformanceFilters,
} from '../../domain/repositories/IPerformanceRepository.js';
import prisma from '../database/prisma.js';

export class PrismaPerformanceRepository implements IPerformanceRepository {
  async create(performance: Performance): Promise<Performance> {
    const created = await prisma.performance.create({
      data: {
        id: performance.id,
        userId: performance.userId,
        exerciseId: performance.exerciseId,
        carga: performance.carga,
        repeticoes: performance.repeticoes,
        data: performance.data,
      },
    });

    return this.toDomain(created);
  }

  async findById(id: string): Promise<Performance | null> {
    const performance = await prisma.performance.findUnique({
      where: { id },
    });

    if (!performance) return null;
    return this.toDomain(performance);
  }

  async findByUserId(userId: string): Promise<Performance[]> {
    const performances = await prisma.performance.findMany({
      where: { userId },
      orderBy: { data: 'desc' },
    });

    return performances.map((p) => this.toDomain(p));
  }

  async findByExerciseId(exerciseId: string): Promise<Performance[]> {
    const performances = await prisma.performance.findMany({
      where: { exerciseId },
      orderBy: { data: 'desc' },
    });

    return performances.map((p) => this.toDomain(p));
  }

  async findByUserAndExercise(userId: string, exerciseId: string): Promise<Performance[]> {
    const performances = await prisma.performance.findMany({
      where: { userId, exerciseId },
      orderBy: { data: 'desc' },
    });

    return performances.map((p) => this.toDomain(p));
  }

  async findWithFilters(filters: PerformanceFilters): Promise<Performance[]> {
    const performances = await prisma.performance.findMany({
      where: {
        ...(filters.userId && { userId: filters.userId }),
        ...(filters.exerciseId && { exerciseId: filters.exerciseId }),
        ...(filters.startDate || filters.endDate
          ? {
              data: {
                ...(filters.startDate && { gte: filters.startDate }),
                ...(filters.endDate && { lte: filters.endDate }),
              },
            }
          : {}),
      },
      orderBy: { data: 'desc' },
    });

    return performances.map((p) => this.toDomain(p));
  }

  async getHistory(userId: string, limit?: number): Promise<Performance[]> {
    const performances = await prisma.performance.findMany({
      where: { userId },
      orderBy: { data: 'desc' },
      take: limit,
    });

    return performances.map((p) => this.toDomain(p));
  }

  private toDomain(raw: {
    id: string;
    userId: string;
    exerciseId: string;
    carga: number;
    repeticoes: number;
    data: Date;
    createdAt: Date;
  }): Performance {
    return Performance.create(
      {
        userId: raw.userId,
        exerciseId: raw.exerciseId,
        carga: raw.carga,
        repeticoes: raw.repeticoes,
        data: raw.data,
        createdAt: raw.createdAt,
      },
      raw.id
    );
  }
}
