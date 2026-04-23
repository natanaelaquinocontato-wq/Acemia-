import { Entity } from './Entity.js';

export interface ExerciseProps {
  nome: string;
  descricao?: string;
  gifUrl?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export class Exercise extends Entity<ExerciseProps> {
  private constructor(props: ExerciseProps, id?: string) {
    super(props, id);
  }

  static create(props: ExerciseProps, id?: string): Exercise {
    return new Exercise(
      {
        ...props,
        createdAt: props.createdAt ?? new Date(),
        updatedAt: props.updatedAt ?? new Date(),
      },
      id
    );
  }

  get nome(): string {
    return this.props.nome;
  }

  get descricao(): string | undefined {
    return this.props.descricao;
  }

  get gifUrl(): string | undefined {
    return this.props.gifUrl;
  }

  get createdAt(): Date | undefined {
    return this.props.createdAt;
  }

  get updatedAt(): Date | undefined {
    return this.props.updatedAt;
  }

  public atualizar(dados: Partial<ExerciseProps>): void {
    if (dados.nome) this.props.nome = dados.nome;
    if (dados.descricao !== undefined) this.props.descricao = dados.descricao;
    if (dados.gifUrl !== undefined) this.props.gifUrl = dados.gifUrl;
    this.props.updatedAt = new Date();
  }

  public toJSON() {
    return {
      id: this.id,
      nome: this.props.nome,
      descricao: this.props.descricao,
      gifUrl: this.props.gifUrl,
      createdAt: this.props.createdAt,
      updatedAt: this.props.updatedAt,
    };
  }
}
