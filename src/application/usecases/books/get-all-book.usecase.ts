import type {BookRepository} from "../../domain/repositories/book.repository";
import type {Book} from "../../domain/entities/book.entity";

export class GetAllBookUseCase {
    constructor(private bookRepository: BookRepository) {
        this.bookRepository = bookRepository;
    }

    async execute(): Promise<Book[]> {
        return await this.bookRepository.getAllBooks();
    }
}
