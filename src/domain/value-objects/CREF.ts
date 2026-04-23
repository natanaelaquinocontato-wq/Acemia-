export class CREF {
  private readonly _value: string;

  private constructor(value: string) {
    this._value = value;
  }

  /**
   * CREF (Conselho Regional de Educação Física)
   * Formato: XXXXXX-G/UF ou variações similares
   * Exemplo: 012345-G/SP, 123456-P/RJ
   */
  static create(cref: string): CREF {
    if (!CREF.isValid(cref)) {
      throw new Error('CREF inválido. Formato esperado: XXXXXX-G/UF');
    }
    return new CREF(cref.toUpperCase().trim());
  }

  static isValid(cref: string): boolean {
    // Formato básico: 6 dígitos, hífen, letra (G ou P), barra, 2 letras UF
    const crefRegex = /^\d{6}-[GP]\/[A-Z]{2}$/i;
    return crefRegex.test(cref.trim());
  }

  get value(): string {
    return this._value;
  }

  public equals(cref: CREF): boolean {
    return this._value === cref._value;
  }

  public toString(): string {
    return this._value;
  }
}
