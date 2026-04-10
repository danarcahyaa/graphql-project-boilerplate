export interface Book {
    id: string;
    title: string;
    body: string;
    coverUrl: string;
    authorId: string;
    totalPage: number;
}

export interface BookCategory extends Book {
    categoryId: string;
}
