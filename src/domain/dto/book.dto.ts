export interface BookOutput {
    id: string;
    title: string;
    body: string;
    coverUrl: string;
    authorId: string;
    totalPage: number;
}

export interface BookWithCategoriesOutput extends BookOutput {
    categoryId: string;
}

export interface BookWithAuthorOutput extends BookOutput {
    authorId: string;
}

export interface BookInput {
    id: string;
}