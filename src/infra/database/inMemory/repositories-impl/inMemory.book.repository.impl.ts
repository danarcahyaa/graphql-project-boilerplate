import type {BookRepository} from "../../../../domain/repositories/book.repository";
import type {Book, BookCategory} from "../../../../domain/entities/book.entity";
import {books} from "../books.data";
import {bookCategories} from "../books-categories.data";
import type { BookWithCategoriesOutput } from "../../../../domain/dto/book.dto";

export default class InMemoryBookRepositoryImpl implements BookRepository{
    getAllBooks(): Promise<Book[]> {
        return Promise.resolve(books);
    }

    getBookById(id: string): Promise<Book | null> {
        const book = books.find(book => book.id === id);
        if(book) return Promise.resolve(book);
        return Promise.resolve(null);
    }

    getBooksByCategories(ids: readonly string[]): Promise<BookCategory[]> {
        const mappings = bookCategories.filter(bc => ids.includes(bc.categoryId));

        const result = mappings.map(mapping => {
            const book = books.find(b => b.id === mapping.bookId);
            return {
                ...book!,
                categoryId: mapping.categoryId
            };
        });

        return Promise.resolve(result);
    }
}