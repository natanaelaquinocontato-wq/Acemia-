import { z } from 'zod';

export const CreateExerciseSchema = z.object({
  nome: z.string().min(1, 'Nome do exercício é obrigatório'),
  descricao: z.string().optional(),
  gifUrl: z.string().url('URL do GIF inválida').optional(),
});

export const UpdateExerciseSchema = z.object({
  nome: z.string().min(1, 'Nome do exercício é obrigatório').optional(),
  descricao: z.string().optional(),
  gifUrl: z.string().url('URL do GIF inválida').optional(),
});

export type CreateExerciseDTO = z.infer<typeof CreateExerciseSchema>;
export type UpdateExerciseDTO = z.infer<typeof UpdateExerciseSchema>;

export interface ExerciseResponseDTO {
  id: string;
  nome: string;
  descricao?: string;
  gifUrl?: string;
  createdAt?: Date;
  updatedAt?: Date;
}
