import { Performance } from '../entities/Performance.js';

export interface PerformanceFilters {
  userId?: string;
  exerciseId?: string;
  startDate?: Date;
  endDate?: Date;
}

export interface IPerformanceRepository {
  create(performance: Performance): Promise<Performance>;
  findById(id: string): Promise<Performance | null>;
  findByUserId(userId: string): Promise<Performance[]>;
  findByExerciseId(exerciseId: string): Promise<Performance[]>;
  findByUserAndExercise(userId: string, exerciseId: string): Promise<Performance[]>;
  findWithFilters(filters: PerformanceFilters): Promise<Performance[]>;
  getHistory(userId: string, limit?: number): Promise<Performance[]>;
}
