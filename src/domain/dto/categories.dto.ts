export interface CategoriesOutput {
    id: string;
    name: string;
}


export interface CategoriesBooksOutput extends CategoriesOutput {
    bookId: string;
}