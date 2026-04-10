import type {BookRepository} from "../../../domain/repositories/book.repository";
import type { BookOutput } from "../../../domain/dto/book.dto";
import type {Cradle} from "../../../infra/injector/types";
import type {Logger} from "winston";

export default class GetBooksByAuthorUseCase {
    private bookRepository: BookRepository;
    private logger: Logger;

    constructor({ postgresBookRepositoryImpl: bookRepository, logger }: Cradle) {
        this.bookRepository = bookRepository;
        this.logger = logger;
    }

    async execute(ids: readonly string[]): Promise<BookOutput[]> {
        this.logger.info(`Fetching books for author ID: ${ids}`);
        return await this.bookRepository.getBooksByAuthor(ids);
    }
}