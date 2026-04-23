import { z } from 'zod';

export const RegisterUserSchema = z.object({
  nome: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres'),
  email: z.string().email('Email inválido'),
  senha: z.string().min(6, 'Senha deve ter pelo menos 6 caracteres'),
  tipo: z.enum(['ALUNO', 'PERSONAL']),
  cref: z.string().optional(),
}).refine((data) => {
  if (data.tipo === 'PERSONAL' && !data.cref) {
    return false;
  }
  return true;
}, {
  message: 'CREF é obrigatório para Personal Trainer',
  path: ['cref'],
});

export const LoginUserSchema = z.object({
  email: z.string().email('Email inválido'),
  senha: z.string().min(1, 'Senha é obrigatória'),
});

export type RegisterUserDTO = z.infer<typeof RegisterUserSchema>;
export type LoginUserDTO = z.infer<typeof LoginUserSchema>;

export interface UserResponseDTO {
  id: string;
  nome: string;
  email: string;
  tipo: 'ALUNO' | 'PERSONAL';
  cref?: string;
  verificado: boolean;
  createdAt?: Date;
}

export interface AuthResponseDTO {
  user: UserResponseDTO;
  token: string;
}
