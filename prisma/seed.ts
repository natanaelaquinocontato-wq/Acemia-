import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Iniciando seed do banco de dados...');

  // Limpar dados existentes (em ordem de dependência)
  await prisma.performance.deleteMany();
  await prisma.workoutExercise.deleteMany();
  await prisma.workout.deleteMany();
  await prisma.exercise.deleteMany();
  await prisma.user.deleteMany();

  // Criar usuários
  const hashedPassword = await bcrypt.hash('123456', 10);

  const aluno = await prisma.user.create({
    data: {
      nome: 'João Silva',
      email: 'joao@email.com',
      senha: hashedPassword,
      tipo: 'ALUNO',
      verificado: true,
    },
  });

  const personal = await prisma.user.create({
    data: {
      nome: 'Maria Santos',
      email: 'maria@email.com',
      senha: hashedPassword,
      tipo: 'PERSONAL',
      cref: '123456-G/SP',
      verificado: true,
    },
  });

  console.log('Usuários criados:', { aluno: aluno.nome, personal: personal.nome });

  // Criar exercícios
  const exercicios = await Promise.all([
    prisma.exercise.create({
      data: {
        nome: 'Supino Reto',
        descricao: 'Exercício para peitoral com barra ou halteres, deitado em banco reto.',
        gifUrl: 'https://example.com/gifs/supino-reto.gif',
      },
    }),
    prisma.exercise.create({
      data: {
        nome: 'Agachamento Livre',
        descricao: 'Exercício composto para pernas e glúteos com barra nas costas.',
        gifUrl: 'https://example.com/gifs/agachamento.gif',
      },
    }),
    prisma.exercise.create({
      data: {
        nome: 'Levantamento Terra',
        descricao: 'Exercício composto para posterior de coxa, glúteos e costas.',
        gifUrl: 'https://example.com/gifs/levantamento-terra.gif',
      },
    }),
    prisma.exercise.create({
      data: {
        nome: 'Desenvolvimento com Halteres',
        descricao: 'Exercício para ombros sentado ou em pé com halteres.',
        gifUrl: 'https://example.com/gifs/desenvolvimento.gif',
      },
    }),
    prisma.exercise.create({
      data: {
        nome: 'Rosca Direta',
        descricao: 'Exercício isolado para bíceps com barra ou halteres.',
        gifUrl: 'https://example.com/gifs/rosca-direta.gif',
      },
    }),
    prisma.exercise.create({
      data: {
        nome: 'Tríceps Pulley',
        descricao: 'Exercício isolado para tríceps no cabo.',
        gifUrl: 'https://example.com/gifs/triceps-pulley.gif',
      },
    }),
    prisma.exercise.create({
      data: {
        nome: 'Remada Curvada',
        descricao: 'Exercício para costas com barra, corpo inclinado.',
        gifUrl: 'https://example.com/gifs/remada-curvada.gif',
      },
    }),
    prisma.exercise.create({
      data: {
        nome: 'Leg Press 45',
        descricao: 'Exercício para pernas na máquina leg press.',
        gifUrl: 'https://example.com/gifs/leg-press.gif',
      },
    }),
  ]);

  console.log(`${exercicios.length} exercícios criados`);

  // Criar treino do personal (que pode ser compartilhado)
  const treinoA = await prisma.workout.create({
    data: {
      nome: 'Treino A - Peito e Tríceps',
      userId: personal.id,
      isClone: false,
      cloneCount: 0,
      exercises: {
        create: [
          { exerciseId: exercicios[0].id, series: 4, repeticoes: 10, ordem: 0 },
          { exerciseId: exercicios[5].id, series: 3, repeticoes: 12, ordem: 1 },
        ],
      },
    },
  });

  const treinoB = await prisma.workout.create({
    data: {
      nome: 'Treino B - Costas e Bíceps',
      userId: personal.id,
      isClone: false,
      cloneCount: 0,
      exercises: {
        create: [
          { exerciseId: exercicios[6].id, series: 4, repeticoes: 10, ordem: 0 },
          { exerciseId: exercicios[4].id, series: 3, repeticoes: 12, ordem: 1 },
        ],
      },
    },
  });

  const treinoC = await prisma.workout.create({
    data: {
      nome: 'Treino C - Pernas',
      userId: personal.id,
      isClone: false,
      cloneCount: 0,
      exercises: {
        create: [
          { exerciseId: exercicios[1].id, series: 4, repeticoes: 8, ordem: 0 },
          { exerciseId: exercicios[2].id, series: 4, repeticoes: 6, ordem: 1 },
          { exerciseId: exercicios[7].id, series: 3, repeticoes: 12, ordem: 2 },
        ],
      },
    },
  });

  console.log('Treinos criados:', {
    treinoA: treinoA.nome,
    treinoB: treinoB.nome,
    treinoC: treinoC.nome,
  });

  // Criar clone de treino para o aluno
  const treinoClonado = await prisma.workout.create({
    data: {
      nome: 'Treino A - Peito e Tríceps (Cópia)',
      userId: aluno.id,
      isClone: true,
      originalWorkoutId: treinoA.id,
      cloneCount: 0,
      exercises: {
        create: [
          { exerciseId: exercicios[0].id, series: 4, repeticoes: 10, ordem: 0 },
          { exerciseId: exercicios[5].id, series: 3, repeticoes: 12, ordem: 1 },
        ],
      },
    },
  });

  // Atualizar contador de clones do treino original
  await prisma.workout.update({
    where: { id: treinoA.id },
    data: { cloneCount: 1 },
  });

  console.log('Treino clonado para o aluno:', treinoClonado.nome);

  // Registrar algumas performances do aluno
  const performances = await Promise.all([
    prisma.performance.create({
      data: {
        userId: aluno.id,
        exerciseId: exercicios[0].id,
        carga: 60,
        repeticoes: 10,
        data: new Date('2024-01-15'),
      },
    }),
    prisma.performance.create({
      data: {
        userId: aluno.id,
        exerciseId: exercicios[0].id,
        carga: 65,
        repeticoes: 10,
        data: new Date('2024-01-22'),
      },
    }),
    prisma.performance.create({
      data: {
        userId: aluno.id,
        exerciseId: exercicios[0].id,
        carga: 70,
        repeticoes: 8,
        data: new Date('2024-01-29'),
      },
    }),
    prisma.performance.create({
      data: {
        userId: aluno.id,
        exerciseId: exercicios[1].id,
        carga: 80,
        repeticoes: 8,
        data: new Date('2024-01-17'),
      },
    }),
    prisma.performance.create({
      data: {
        userId: aluno.id,
        exerciseId: exercicios[1].id,
        carga: 90,
        repeticoes: 8,
        data: new Date('2024-01-24'),
      },
    }),
  ]);

  console.log(`${performances.length} registros de performance criados`);

  console.log('\nSeed concluído com sucesso!');
  console.log('\nCredenciais de teste:');
  console.log('- Aluno: joao@email.com / 123456');
  console.log('- Personal: maria@email.com / 123456');
}

main()
  .catch((e) => {
    console.error('Erro ao executar seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
