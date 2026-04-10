import type {BookRepository} from "../../../../domain/repositories/book.repository";
import type {Book} from "../../../../domain/entities/book.entity";
import {PrismaClient} from "@prisma/client";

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
    async getBooksByCategories(ids: readonly string[]): Promise<Book[]> {
        return  this.prisma.book.findMany({
            include: {
                bookCategories: {
                    select: {
                        bookId: true,
                    },
                    where: {
                        categoryId: {
                            in: [
                                ...ids
                            ]
                        }
                    }
                }
            }
        })
    }
}