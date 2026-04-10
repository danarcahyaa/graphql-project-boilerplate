import type {BookRepository} from "../../../../../domain/repositories/book.repository";
import type {Book, BookCategory} from "../../../../../domain/entities/book.entity";
import {PrismaClient} from "@prisma/client";
import {PostgresBookMapper} from "./postgres.book.mapper";

export default class PostgresBookRepositoryImpl implements BookRepository {
    private readonly prisma: PrismaClient;

    constructor({prisma}: { prisma: PrismaClient}) {
        this.prisma = prisma;
    }

    async getAllBooks(): Promise<Book[]> {
        return  this.prisma.book.findMany();
    }

    async getBookById(id: string): Promise<Book | null> {
        return  this.prisma.book.findUnique({

            where: {
                id
            }
        });

    }
    async getBooksByCategories(ids: readonly string[]): Promise<BookCategory[]> {
        const result = await this.prisma.bookCategories.findMany({
            where: {
                categoryId: {
                    in: [
                        ...ids,
                    ]
                }
            },
            include: {
                books: true
            }
        })

        return result.map((category) => PostgresBookMapper.toBookCategoryMapper(category))
    }

    async getBooksByAuthor(ids: readonly string[]): Promise<Book[]> {
        return this.prisma.book.findMany({
            where: {
                authorId: {
                    in: [
                        ...ids,
                    ]
                }
            },
        })
    }
}