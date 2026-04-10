import type {CategoriesRepository} from "../../../domain/repositories/categories.repository";
import type { CategoriesBooksOutput } from "../../../domain/dto/categories.dto";
import type {Cradle} from "../../../infra/injector/types";
import type {Logger} from "winston";

export default class GetCategoriesBooksUseCase {
    private categoriesRepository: CategoriesRepository;
    private logger: Logger;

    constructor({ postgresCategoriesRepositoryImpl: categoriesRepository, logger }: Cradle) {
        this.categoriesRepository = categoriesRepository;
        this.logger = logger;
    }

    async execute(ids: readonly string[]): Promise<CategoriesBooksOutput[]> {
        this.logger.info(`Fetching categories for following book IDs: ${ids.join(', ')}`);
        return await this.categoriesRepository.getCategoriesByBooks(ids);
    }
}