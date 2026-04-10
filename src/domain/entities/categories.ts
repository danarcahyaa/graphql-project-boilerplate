export interface Categories {
    id: string;
    name: string;
}

export interface CategoriesBook extends Categories {
    bookId: string;
}