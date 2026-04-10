import type {Categories, CategoriesBook} from "../entities/categories";

export interface CategoriesRepository {
    getAllCategories(): Promise<Categories[]>;
    getCategoryById(id: string): Promise<Categories | null>;
    getCategoriesByBooks(ids: readonly string[]): Promise<CategoriesBook[]>;
}