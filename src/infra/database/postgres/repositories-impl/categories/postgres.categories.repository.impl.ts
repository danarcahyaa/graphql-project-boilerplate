import type {CategoriesRepository} from "../../../../domain/repositories/categories.repository";
import type {PrismaClient} from "@prisma/client";
import type {Categories, CategoriesWithBooks} from "../../../../domain/entities/categories";

export default class PostgresCategoriesRepositoryImpl implements  CategoriesRepository{
    private readonly prisma: PrismaClient;
    constructor({prisma}: {prisma: PrismaClient}) {
        this.prisma = prisma;
    }

    async getAllCategories(): Promise<Categories[]> {
        return this.prisma.categories.findMany();
    }

    async getCategoryById(id: string): Promise<Categories | null> {
        return this.prisma.categories.findUnique({
            where: {
                id
            }
        });
    }

    async getCategoriesBooks(ids: readonly string[]): Promise<Categories[]> {
        return this.prisma.bookCategories.findMany({
            where: {
                bookId: {
                    in: [
                        ...ids,
                    ]
                }
            },
            include: {
                categories: true
            }
        })
    }
}