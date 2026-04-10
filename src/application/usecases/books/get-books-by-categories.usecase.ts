import type {BookRepository} from "../../../domain/repositories/book.repository";
import type {Book} from "../../../domain/entities/book.entity";

export class GetBatchBooksUsecase {
    constructor(private bookRepository: BookRepository) {
        this.bookRepository = bookRepository;
    }

    async execute(ids: readonly string[]): Promise<Book[]> {
        return this.bookRepository.getBatchBooks(ids);
    }
}