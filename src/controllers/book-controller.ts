import { Request, Response } from "express";
import { BookService } from "../services/book-service";

// ISP (Interface Segregation Principle) - Princípio da Segregação de Interfaces.

/**
 * O ISP (Princípio da Segregação de Interfaces) é o "I" do SOLID e afirma que:
 * "Nenhum cliente deve ser forçado a depender de métodos que não utiliza"
 * Em outras palavras: é melhor ter várias interfaces específicas do que uma única interface genérica e extensa. 
 */

export interface IGetBooks {
  getAllBooks(req: Request, res: Response): void;
  getBookById(req: Request, res: Response): void;
}

export interface ICreateBook {
  createBook(req: Request, res: Response): void;
}

export interface IUpdateBook {
  updateBook(req: Request, res: Response): void;
}

export interface IDeleteBook {
  deleteBook(req: Request, res: Response): void;
}

export class BookController
  implements IGetBooks, ICreateBook, IUpdateBook, IDeleteBook
{
  constructor(private bookService: BookService) {}

  getAllBooks(req: Request, res: Response): void {
    const ano = Number(req.query.ano);
    const books = ano
      ? this.bookService.getBooksByYear(ano)
      : this.bookService.getAllBooks();

    res.status(200).json(books);
  }

  getBookById(req: Request, res: Response): void {
    const id = Number(req.params.id);
    const book = this.bookService.getBookById(id);

    if (!book) {
      res.status(404).json({ message: "Livro não encontrado!" });
      return;
    }

    res.status(200).json(book);
  }

  createBook(req: Request, res: Response): void {
    const book = this.bookService.createBook(req.body);
    res.status(201).json(book);
  }

  updateBook(req: Request, res: Response): void {
    const id = Number(req.params.id);
    const book = this.bookService.updateBook(id, req.body);

    if (!book) {
      res.status(404).json({ message: "Livro não encontrado!" });
      return;
    }

    res.status(200).json(book);
  }

  deleteBook(req: Request, res: Response): void {
    const id = Number(req.params.id);
    const deleted = this.bookService.deleteBook(id);

    if (!deleted) {
      res.status(404).json({ message: "Livro não encontrado!" });
      return;
    }

    res.status(204).send();
  }
}