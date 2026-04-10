import type {Book, BookCategory} from "../../../../../domain/entities/book.entity";
import {Prisma} from "@prisma/client";

type PrismaBookCategoryJoin = Prisma.BookCategoriesGetPayload<{
    include: {books: true}
}>;

export class PostgresBookMapper {
    static toDomain(raw: any): Book {
        return {
            id: raw.id,
            title: raw.title,
            body: raw.body,
            coverUrl: raw.coverUrl,
            authorId: raw.authorId,
            totalPage: raw.totalPage,
        }
    }

    static toBookCategoryMapper(raw: PrismaBookCategoryJoin): BookCategory {
        return {
            id: raw.id,
            title: raw.books.title,
            body: raw.books.body,
            coverUrl: raw.books.coverUrl,
            totalPage: raw.books.totalPage,
            authorId: raw.books.authorId,
            categoryId: raw.categoryId,
        }
    }
}