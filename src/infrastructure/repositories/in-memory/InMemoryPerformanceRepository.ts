import { Performance } from '../../../domain/entities/Performance.js';
import {
  IPerformanceRepository,
  PerformanceFilters,
} from '../../../domain/repositories/IPerformanceRepository.js';

export class InMemoryPerformanceRepository implements IPerformanceRepository {
  public performances: Performance[] = [];

  async create(performance: Performance): Promise<Performance> {
    this.performances.push(performance);
    return performance;
  }

  async findById(id: string): Promise<Performance | null> {
    return this.performances.find((p) => p.id === id) || null;
  }

  async findByUserId(userId: string): Promise<Performance[]> {
    return this.performances.filter((p) => p.userId === userId);
  }

  async findByExerciseId(exerciseId: string): Promise<Performance[]> {
    return this.performances.filter((p) => p.exerciseId === exerciseId);
  }

  async findByUserAndExercise(
    userId: string,
    exerciseId: string
  ): Promise<Performance[]> {
    return this.performances.filter(
      (p) => p.userId === userId && p.exerciseId === exerciseId
    );
  }

  async findWithFilters(filters: PerformanceFilters): Promise<Performance[]> {
    return this.performances.filter((p) => {
      if (filters.userId && p.userId !== filters.userId) return false;
      if (filters.exerciseId && p.exerciseId !== filters.exerciseId) return false;
      if (filters.startDate && p.data < filters.startDate) return false;
      if (filters.endDate && p.data > filters.endDate) return false;
      return true;
    });
  }

  async getHistory(userId: string, limit?: number): Promise<Performance[]> {
    const userPerformances = this.performances
      .filter((p) => p.userId === userId)
      .sort((a, b) => b.data.getTime() - a.data.getTime());

    return limit ? userPerformances.slice(0, limit) : userPerformances;
  }

  clear(): void {
    this.performances = [];
  }
}
