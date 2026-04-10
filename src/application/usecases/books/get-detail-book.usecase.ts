import type {BookRepository} from "../../../domain/repositories/book.repository";
import type { BookInput, BookOutput } from "../../../domain/dto/book.dto";
import type {Cradle} from "../../../infra/injector/types";
import {NotFoundError} from "../../../domain/errors/domain.errors";
import type {Logger} from "winston";

export default class GetDetailBookUseCase {
    private bookRepository: BookRepository;
    private logger: Logger;

    constructor({ postgresBookRepositoryImpl: bookRepository, logger }: Cradle) {
        this.bookRepository = bookRepository;
        this.logger = logger;
    }

    async execute(input: BookInput): Promise<BookOutput> {
        this.logger.info(`Fetching details for book ID: ${input.id}`);
        
        const book = await this.bookRepository.getBookById(input.id);
        
        if (!book) {
            throw new NotFoundError(`Book with ID ${input.id} not found`);
        }

        return book;
    }
}