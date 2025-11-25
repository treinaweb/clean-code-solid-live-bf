// OCP: Interface que define o contrato - permite extensão sem modificação
export interface IValidator {
  validate(data: any): { isValid: boolean; errors: string[] };
}

// OCP: Nova implementação de validador SEM modificar a interface ou outros validadores
// SRP: Responsabilidade única - validar apenas dados de Book
export class BookValidator implements IValidator {
  // SRP: Método com responsabilidade única - validar um livro
  validate(data: any): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];

    // SRP: Cada bloco valida uma regra específica
    if (!data.nome || typeof data.nome !== "string") {
      errors.push("Nome é obrigatório e deve ser uma string");
    }

    if (!data.ano || typeof data.ano !== "number") {
      errors.push("Ano é obrigatório e deve ser um número");
    }

    if (data.ano < 1000 || data.ano > new Date().getFullYear()) {
      errors.push(`Ano deve estar entre 1000 e ${new Date().getFullYear()}`);
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }
}

// OCP: Sistema ABERTO para extensão - novo validador adicionado sem modificar código existente
// OCP: Sistema FECHADO para modificação - BookValidator não foi alterado
// SRP: Responsabilidade única - validar apenas dados de Author
// LSP: Substitui IValidator sem quebrar o comportamento esperado
export class AuthorValidator implements IValidator {
  // SRP: Método com responsabilidade única - validar um autor
  validate(data: any): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (!data.nome || typeof data.nome !== "string") {
      errors.push("Nome do autor é obrigatório");
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }
}