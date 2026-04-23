import { Entity } from './Entity.js';
import { Email } from '../value-objects/Email.js';
import { CREF } from '../value-objects/CREF.js';

export type UserType = 'ALUNO' | 'PERSONAL';

export interface UserProps {
  nome: string;
  email: Email;
  senha: string;
  tipo: UserType;
  cref?: CREF;
  verificado: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export class User extends Entity<UserProps> {
  private constructor(props: UserProps, id?: string) {
    super(props, id);
  }

  static create(props: UserProps, id?: string): User {
    if (props.tipo === 'PERSONAL' && !props.cref) {
      throw new Error('Personal trainer deve ter CREF válido');
    }

    return new User(
      {
        ...props,
        verificado: props.verificado ?? false,
        createdAt: props.createdAt ?? new Date(),
        updatedAt: props.updatedAt ?? new Date(),
      },
      id
    );
  }

  get nome(): string {
    return this.props.nome;
  }

  get email(): Email {
    return this.props.email;
  }

  get senha(): string {
    return this.props.senha;
  }

  get tipo(): UserType {
    return this.props.tipo;
  }

  get cref(): CREF | undefined {
    return this.props.cref;
  }

  get verificado(): boolean {
    return this.props.verificado;
  }

  get createdAt(): Date | undefined {
    return this.props.createdAt;
  }

  get updatedAt(): Date | undefined {
    return this.props.updatedAt;
  }

  public verificar(): void {
    this.props.verificado = true;
    this.props.updatedAt = new Date();
  }

  public atualizarSenha(novaSenha: string): void {
    this.props.senha = novaSenha;
    this.props.updatedAt = new Date();
  }

  public toJSON() {
    return {
      id: this.id,
      nome: this.props.nome,
      email: this.props.email.value,
      tipo: this.props.tipo,
      cref: this.props.cref?.value,
      verificado: this.props.verificado,
      createdAt: this.props.createdAt,
      updatedAt: this.props.updatedAt,
    };
  }
}
