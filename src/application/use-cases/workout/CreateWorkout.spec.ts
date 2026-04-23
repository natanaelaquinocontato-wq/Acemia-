import { describe, it, expect, beforeEach } from 'vitest';
import { CreateWorkout } from './CreateWorkout.js';
import { InMemoryWorkoutRepository } from '../../../infrastructure/repositories/in-memory/InMemoryWorkoutRepository.js';

describe('CreateWorkout', () => {
  let createWorkout: CreateWorkout;
  let workoutRepository: InMemoryWorkoutRepository;

  beforeEach(() => {
    workoutRepository = new InMemoryWorkoutRepository();
    createWorkout = new CreateWorkout(workoutRepository);
  });

  it('deve criar um novo treino', async () => {
    const userId = 'user-123';

    const result = await createWorkout.execute(userId, {
      nome: 'Treino A - Peito e Triceps',
    });

    expect(result).toHaveProperty('id');
    expect(result.nome).toBe('Treino A - Peito e Triceps');
    expect(result.userId).toBe(userId);
    expect(result.isClone).toBe(false);
    expect(result.cloneCount).toBe(0);
    expect(result.exercises).toEqual([]);
    expect(workoutRepository.workouts).toHaveLength(1);
  });

  it('deve criar treino com data especifica', async () => {
    const userId = 'user-123';
    const dataEspecifica = '2024-06-15';

    const result = await createWorkout.execute(userId, {
      nome: 'Treino B',
      data: dataEspecifica,
    });

    expect(result.data).toEqual(new Date(dataEspecifica));
  });

  it('deve criar treino com data atual se nao informada', async () => {
    const userId = 'user-123';
    const antes = new Date();

    const result = await createWorkout.execute(userId, {
      nome: 'Treino C',
    });

    const depois = new Date();
    expect(result.data.getTime()).toBeGreaterThanOrEqual(antes.getTime());
    expect(result.data.getTime()).toBeLessThanOrEqual(depois.getTime());
  });

  it('deve permitir criar multiplos treinos para o mesmo usuario', async () => {
    const userId = 'user-123';

    await createWorkout.execute(userId, { nome: 'Treino A' });
    await createWorkout.execute(userId, { nome: 'Treino B' });
    await createWorkout.execute(userId, { nome: 'Treino C' });

    expect(workoutRepository.workouts).toHaveLength(3);
    
    const userWorkouts = await workoutRepository.findByUserId(userId);
    expect(userWorkouts).toHaveLength(3);
  });
});
