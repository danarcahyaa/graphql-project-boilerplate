import type {CategoriesRepository} from "../../../domain/repositories/categories.repository";
import type {Categories} from "../../../domain/entities/categories";

export class GetCategoriesByBooksUseCase {
    constructor(private categoriesRepository: CategoriesRepository) {
        this.categoriesRepository = categoriesRepository;
    }

    async execute(ids: readonly string[]): Promise<Categories[]> {
        return await this.categoriesRepository.getCategoriesByBooks(ids);
    }
}