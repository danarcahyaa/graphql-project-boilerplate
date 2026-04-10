import type {BookRepository} from "../../../domain/repositories/book.repository";
import type {BookOutput, BookWithCategoriesOutput} from "../../../domain/dto/book.dto";
import type {Cradle} from "../../../infra/injector/types";
import type {Logger} from "winston";

export default class GetBooksByCategoriesUseCase {
    private bookRepository: BookRepository;
    private logger: Logger;

    constructor({ postgresBookRepositoryImpl: bookRepository, logger }: Cradle) {
        this.bookRepository = bookRepository;
        this.logger = logger;
    }

    async execute(ids: readonly string[]): Promise<BookWithCategoriesOutput[]> {
        this.logger.info(`Fetching books for following category IDs: ${ids.join(', ')}`);
        return await this.bookRepository.getBooksByCategories(ids);
    }
}