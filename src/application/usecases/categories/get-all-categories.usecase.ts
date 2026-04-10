import type {CategoriesRepository} from "../../../domain/repositories/categories.repository";
import type { CategoriesOutput } from "../../../domain/dto/categories.dto";
import type {Cradle} from "../../../infra/injector/types";
import type {Logger} from "winston";

export default class GetAllCategoriesUseCase {
    private categoriesRepository: CategoriesRepository;
    private logger: Logger;

    constructor({ postgresCategoriesRepositoryImpl: categoriesRepository, logger }: Cradle) {
        this.categoriesRepository = categoriesRepository;
        this.logger = logger;
    }

    async execute(): Promise<CategoriesOutput[]> {
        this.logger.info("Executing GetAllCategoriesUseCase");
        return await this.categoriesRepository.getAllCategories();
    }
}