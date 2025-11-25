import { Router } from "express";
import { loggerMiddleware, validateBookMiddleware } from "./middlewares";
import { BookController } from "./controllers/book-controller";
import { BookService } from "./services/book-service";
import { BookRepository } from "./repositories/book-repository";

const router = Router();

// Injeção de dependência
const bookRepository = new BookRepository();
const bookService = new BookService(bookRepository);
const bookController = new BookController(bookService);

router.use(loggerMiddleware);

// GET
router.get("/books", (req, res) => bookController.getAllBooks(req, res));
router.get("/books/:id", (req, res) => bookController.getBookById(req, res));

// POST
router.post("/books", validateBookMiddleware, (req, res) =>
  bookController.createBook(req, res)
);

// PATCH
router.patch("/books/:id", (req, res) =>
  bookController.updateBook(req, res)
);

// DELETE
router.delete("/books/:id", (req, res) =>
  bookController.deleteBook(req, res)
);

export default router;