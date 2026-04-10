import type {CategoriesRepository} from "../../../../domain/repositories/categories.repository";
import type {Categories, CategoriesBook} from "../../../../domain/entities/categories";
import {categories} from "../categories.data";
import {bookCategories} from "../books-categories.data";

export default class InMemoryCategoriesRepositoryImpl implements CategoriesRepository{
    getAllCategories(): Promise<Categories[]> {
        return Promise.resolve(categories);
    }

    getCategoryById(id: string): Promise<Categories | null> {
        const category = categories.find(category => category.id === id);
        if(category) return Promise.resolve(category);
        return Promise.resolve(null);
    }

    getCategoriesByBooks(ids: readonly string[]): Promise<CategoriesBook[]> {
        const mappings = bookCategories.filter(bc => ids.includes(bc.bookId));

        const result = mappings.map(mapping => {
            const category = categories.find(c => c.id === mapping.categoryId);

            return {
                ...category!,
                bookId: mapping.bookId
            };
        });

        return Promise.resolve(result);
    }
}