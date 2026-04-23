export class Email {
  private readonly _value: string;

  private constructor(value: string) {
    this._value = value;
  }

  static create(email: string): Email {
    if (!Email.isValid(email)) {
      throw new Error('Email inválido');
    }
    return new Email(email.toLowerCase().trim());
  }

  static isValid(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  get value(): string {
    return this._value;
  }

  public equals(email: Email): boolean {
    return this._value === email._value;
  }

  public toString(): string {
    return this._value;
  }
}
