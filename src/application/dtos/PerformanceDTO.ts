import { z } from 'zod';

export const RecordPerformanceSchema = z.object({
  exerciseId: z.string().uuid('ID do exercício inválido'),
  carga: z.number().min(0, 'Carga não pode ser negativa'),
  repeticoes: z.number().int().min(1, 'Repetições deve ser pelo menos 1'),
  data: z.string().datetime().optional(),
});

export const GetPerformanceHistorySchema = z.object({
  exerciseId: z.string().uuid('ID do exercício inválido').optional(),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional(),
  limit: z.number().int().min(1).max(100).optional(),
});

export type RecordPerformanceDTO = z.infer<typeof RecordPerformanceSchema>;
export type GetPerformanceHistoryDTO = z.infer<typeof GetPerformanceHistorySchema>;

export interface PerformanceResponseDTO {
  id: string;
  userId: string;
  exerciseId: string;
  exerciseName?: string;
  carga: number;
  repeticoes: number;
  data: Date;
  createdAt?: Date;
}
