import type {CategoriesRepository} from "../../../domain/repositories/categories.repository";
import type {Categories} from "../../../domain/entities/categories";
import type {BookCategories} from "../../../domain/entities/book-categories.entity";

export class InMemoryCategoriesRepositoryImpl implements CategoriesRepository{
    private categories: Categories[] = [
        {
            id: "smnjwk29o",
            name: "Fantasy",
        },
        {
            id: "ncknwoiwod",
            name: "Self Improvement",
        },
        {
            id: "sodmioi2",
            name: "Romance",
        },
        {
            id: "adionihud",
            name: "Social Politics",
        },
        {
            id: "skjdnji38",
            name: "Novel",
        },
    ];

    private bookCategories: BookCategories[] = [
        {
            bookId: "sjkndsjndi32o9i9",
            categoryId: "smnjwk29o"
        },
        {
            bookId: "sjkndsjndi32o9i9",
            categoryId: "smnjwk29o"
        },
        {
            bookId: "sjkndsjndi32o9i9",
            categoryId: "smnjwk29o"
        },
        {
            bookId: "sjkndsjndi32o9i9",
            categoryId: "skjdnji38"
        },
        {
            bookId: "woihduihcbaiu2",
            categoryId: "adionihud"
        },

    ];

    getAllCategories(): Promise<Categories[]> {
        return Promise.resolve(this.categories);
    }

    getCategoryById(id: string): Promise<Categories | null> {
        const category = this.categories.find(category => category.id === id);
        if(category) return Promise.resolve(category);
        return Promise.resolve(null);
    }

    getCategoriesBooks(ids: readonly string[]): Promise<(Categories & {bookId: string})[]> {
        const mappings = this.bookCategories.filter(bc => ids.includes(bc.bookId));

        const result = mappings.map(mapping => {
            const category = this.categories.find(c => c.id === mapping.categoryId);

            return {
                ...category!,
                bookId: mapping.bookId
            };
        });

        return Promise.resolve(result);
    }
}