// OCP (Open/Closed Principle) - Princípio Aberto/Fechado

/**
 * A interface genérica IRepository<T> está aberta para extensão
 * (pode criar novos repositórios) mas fechada para modificação 
 * (não precisa alterar a interface existente).
 * 
 * class UserRepository implements IRepository<User> { ... }
 * class ProductRepository implements IRepository<Product> { ... }
 * 
 */

export interface IRepository<T> {
  getAll(): T[];
  getById(id: number): T | undefined;
  create(item: T): T;
  update(id: number, item: Partial<T>): T | undefined;
  delete(id: number): boolean;
}

import { DATABASE_BOOKS, Book } from "../database";

export class BookRepository implements IRepository<Book> {
  getAll(): Book[] {
    return DATABASE_BOOKS;
  }

  getById(id: number): Book | undefined {
    return DATABASE_BOOKS.find((book) => book.id === id);
  }

  create(item: Book): Book {
    DATABASE_BOOKS.push(item);
    return item;
  }

  update(id: number, item: Partial<Book>): Book | undefined {
    const index = DATABASE_BOOKS.findIndex((book) => book.id === id);
    if (index < 0) return undefined;

    DATABASE_BOOKS[index] = { ...DATABASE_BOOKS[index], ...item };
    return DATABASE_BOOKS[index];
  }

  delete(id: number): boolean {
    const index = DATABASE_BOOKS.findIndex((book) => book.id === id);
    if (index < 0) return false;

    DATABASE_BOOKS.splice(index, 1);
    return true;
  }
}