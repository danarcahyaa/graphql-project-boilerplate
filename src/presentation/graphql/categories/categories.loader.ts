import DataLoader  from "dataloader";
import GetCategoriesBooksUseCase from "../../../application/usecases/categories/get-categories-books.usecase";
import type { CategoriesBooksOutput } from "../../../domain/dto/categories.dto";

export const categoriesLoader = (getCategoriesBooks: GetCategoriesBooksUseCase) => {
    return new DataLoader(async (ids: readonly string[]) => {
        const categories = await getCategoriesBooks.execute(ids);
        const categoryGroup = new Map<string, any[]>();

        categories.forEach((category: CategoriesBooksOutput) => {
            const currentList = categoryGroup.get(category.bookId) || [];
            currentList.push({
                id: category.id,
                name: category.name,
            });
            categoryGroup.set(category.bookId, currentList);
        });

        return ids.map(id => {
            return categoryGroup.get(id) || [];
        });
    });
}