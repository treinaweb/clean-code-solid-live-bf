import { Book } from "../database";
import { IRepository } from "../repositories/book-repository";

/**
 * SRP - Cada método tem uma única responsabilidade bem definida
 * OCP - Aberta para extensão (novos repositórios), fechada para modificação
 * DIP - Depende de abstração (IRepository), não de implementação concreta
 */

export class BookService {
  constructor(private bookRepository: IRepository<Book>) {}

  getAllBooks(): Book[] {
    return this.bookRepository.getAll();
  }

  getBookById(id: number): Book | undefined {
    return this.bookRepository.getById(id);
  }

  getBooksByYear(ano: number): Book[] {
    return this.bookRepository.getAll().filter((book) => book.ano === ano);
  }

  createBook(book: Book): Book {
    return this.bookRepository.create(book);
  }

  updateBook(id: number, newBook: Partial<Omit<Book, "id">>): Book | undefined {
    return this.bookRepository.update(id, newBook);
  }

  deleteBook(id: number): boolean {
    return this.bookRepository.delete(id);
  }
}