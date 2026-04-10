import type {Book, BookCategory} from "../entities/book.entity";

export interface BookRepository {
    getAllBooks(): Promise<Book[]>;
    getBookById(id: string): Promise<Book | null>;
    getBooksByCategories(ids: readonly string[]): Promise<BookCategory[]>;
    getBooksByAuthor(ids: readonly string[]): Promise<Book[]>;
}
