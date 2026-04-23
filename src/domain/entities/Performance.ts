import { Entity } from './Entity.js';

export interface PerformanceProps {
  userId: string;
  exerciseId: string;
  carga: number;
  repeticoes: number;
  data: Date;
  createdAt?: Date;
}

export class Performance extends Entity<PerformanceProps> {
  private constructor(props: PerformanceProps, id?: string) {
    super(props, id);
  }

  static create(props: PerformanceProps, id?: string): Performance {
    if (props.carga < 0) {
      throw new Error('Carga não pode ser negativa');
    }
    if (props.repeticoes < 1) {
      throw new Error('Repetições deve ser pelo menos 1');
    }

    return new Performance(
      {
        ...props,
        data: props.data ?? new Date(),
        createdAt: props.createdAt ?? new Date(),
      },
      id
    );
  }

  get userId(): string {
    return this.props.userId;
  }

  get exerciseId(): string {
    return this.props.exerciseId;
  }

  get carga(): number {
    return this.props.carga;
  }

  get repeticoes(): number {
    return this.props.repeticoes;
  }

  get data(): Date {
    return this.props.data;
  }

  get createdAt(): Date | undefined {
    return this.props.createdAt;
  }

  public toJSON() {
    return {
      id: this.id,
      userId: this.props.userId,
      exerciseId: this.props.exerciseId,
      carga: this.props.carga,
      repeticoes: this.props.repeticoes,
      data: this.props.data,
      createdAt: this.props.createdAt,
    };
  }
}
