import type {CategoriesRepository} from "../../../domain/repositories/categories.repository";
import type { CategoriesOutput } from "../../../domain/dto/categories.dto";
import type {Cradle} from "../../../infra/injector/types";
import {NotFoundError} from "../../../domain/errors/domain.errors";
import type {Logger} from "winston";

export default class GetDetailCategoryUseCase {
    private categoriesRepository: CategoriesRepository;
    private logger: Logger;

    constructor({ postgresCategoriesRepositoryImpl: categoriesRepository, logger }: Cradle) {
        this.categoriesRepository = categoriesRepository;
        this.logger = logger;
    }

    async execute(id: string): Promise<CategoriesOutput> {
        this.logger.info(`Fetching details for category ID: ${id}`);
        
        const category = await this.categoriesRepository.getCategoryById(id);
        
        if (!category) {
            throw new NotFoundError(`Category with ID ${id} not found`);
        }

        return category;
    }
}