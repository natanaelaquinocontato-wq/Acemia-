import { Entity } from './Entity.js';

export interface WorkoutExerciseData {
  exerciseId: string;
  series: number;
  repeticoes: number;
  ordem: number;
}

export interface WorkoutProps {
  nome: string;
  data: Date;
  userId: string;
  isClone: boolean;
  originalWorkoutId?: string;
  cloneCount: number;
  exercises?: WorkoutExerciseData[];
  createdAt?: Date;
  updatedAt?: Date;
}

export class Workout extends Entity<WorkoutProps> {
  private constructor(props: WorkoutProps, id?: string) {
    super(props, id);
  }

  static create(props: WorkoutProps, id?: string): Workout {
    return new Workout(
      {
        ...props,
        isClone: props.isClone ?? false,
        cloneCount: props.cloneCount ?? 0,
        exercises: props.exercises ?? [],
        createdAt: props.createdAt ?? new Date(),
        updatedAt: props.updatedAt ?? new Date(),
      },
      id
    );
  }

  get nome(): string {
    return this.props.nome;
  }

  get data(): Date {
    return this.props.data;
  }

  get userId(): string {
    return this.props.userId;
  }

  get isClone(): boolean {
    return this.props.isClone;
  }

  get originalWorkoutId(): string | undefined {
    return this.props.originalWorkoutId;
  }

  get cloneCount(): number {
    return this.props.cloneCount;
  }

  get exercises(): WorkoutExerciseData[] {
    return this.props.exercises ?? [];
  }

  get createdAt(): Date | undefined {
    return this.props.createdAt;
  }

  get updatedAt(): Date | undefined {
    return this.props.updatedAt;
  }

  public canBeShared(): boolean {
    // Apenas treino original pode ser compartilhado
    return !this.props.isClone;
  }

  public incrementCloneCount(): void {
    this.props.cloneCount += 1;
    this.props.updatedAt = new Date();
  }

  public clone(newUserId: string): Workout {
    if (!this.canBeShared()) {
      throw new Error('Treino clonado não pode ser compartilhado');
    }

    return Workout.create({
      nome: `${this.props.nome} (Cópia)`,
      data: new Date(),
      userId: newUserId,
      isClone: true,
      originalWorkoutId: this.id,
      cloneCount: 0,
      // Copia apenas estrutura (series/repetições), NÃO copia cargas
      exercises: this.props.exercises?.map((ex) => ({
        exerciseId: ex.exerciseId,
        series: ex.series,
        repeticoes: ex.repeticoes,
        ordem: ex.ordem,
      })),
    });
  }

  public atualizar(dados: Partial<Pick<WorkoutProps, 'nome' | 'data'>>): void {
    if (dados.nome) this.props.nome = dados.nome;
    if (dados.data) this.props.data = dados.data;
    this.props.updatedAt = new Date();
  }

  public adicionarExercicio(exercicio: WorkoutExerciseData): void {
    const exists = this.props.exercises?.some(
      (e) => e.exerciseId === exercicio.exerciseId
    );
    if (exists) {
      throw new Error('Exercício já existe neste treino');
    }
    this.props.exercises = [...(this.props.exercises ?? []), exercicio];
    this.props.updatedAt = new Date();
  }

  public toJSON() {
    return {
      id: this.id,
      nome: this.props.nome,
      data: this.props.data,
      userId: this.props.userId,
      isClone: this.props.isClone,
      originalWorkoutId: this.props.originalWorkoutId,
      cloneCount: this.props.cloneCount,
      exercises: this.props.exercises,
      createdAt: this.props.createdAt,
      updatedAt: this.props.updatedAt,
    };
  }
}
