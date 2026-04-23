import { z } from 'zod';

export const CreateWorkoutSchema = z.object({
  nome: z.string().min(1, 'Nome do treino é obrigatório'),
  data: z.string().datetime().optional(),
});

export const UpdateWorkoutSchema = z.object({
  nome: z.string().min(1, 'Nome do treino é obrigatório').optional(),
  data: z.string().datetime().optional(),
});

export const AddExerciseToWorkoutSchema = z.object({
  exerciseId: z.string().uuid('ID do exercício inválido'),
  series: z.number().int().min(1, 'Séries deve ser pelo menos 1'),
  repeticoes: z.number().int().min(1, 'Repetições deve ser pelo menos 1'),
  ordem: z.number().int().min(0).optional(),
});

export type CreateWorkoutDTO = z.infer<typeof CreateWorkoutSchema>;
export type UpdateWorkoutDTO = z.infer<typeof UpdateWorkoutSchema>;
export type AddExerciseToWorkoutDTO = z.infer<typeof AddExerciseToWorkoutSchema>;

export interface WorkoutExerciseResponseDTO {
  exerciseId: string;
  exerciseName?: string;
  series: number;
  repeticoes: number;
  ordem: number;
}

export interface WorkoutResponseDTO {
  id: string;
  nome: string;
  data: Date;
  userId: string;
  isClone: boolean;
  originalWorkoutId?: string;
  cloneCount: number;
  exercises: WorkoutExerciseResponseDTO[];
  createdAt?: Date;
  updatedAt?: Date;
}
